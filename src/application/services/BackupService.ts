import type { BaseRecord } from '@domain/entities/BaseRecord';
import { db } from '@infrastructure/database/db';
import type { BackupData } from './ExportService';

export interface BackupValidationResult {
  valid: boolean;
  data?: BackupData;
  errors: string[];
}

export interface RestoreResult {
  added: number;
  updated: number;
  skipped: number;
  total: number;
}

const REQUIRED_RECORD_STRING_FIELDS = [
  'id',
  'moduleType',
  'recordType',
  'localDate',
  'localTime',
  'timezone',
] as const;

export class BackupService {
  parseAndValidate(jsonString: string): BackupValidationResult {
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonString);
    } catch {
      return {
        valid: false,
        errors: ['El archivo no contiene un JSON válido.'],
      };
    }
    return this.validateBackup(parsed);
  }

  validateBackup(data: unknown): BackupValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return {
        valid: false,
        errors: ['El archivo de respaldo debe ser un objeto JSON.'],
      };
    }

    const candidate = data as Record<string, unknown>;

    if (candidate.version !== 1) {
      errors.push('Versión de respaldo no soportada (se esperaba versión 1).');
    }

    if (typeof candidate.exportedAt !== 'string' || !candidate.exportedAt) {
      errors.push('Falta la fecha de exportación (exportedAt).');
    }

    if (!Array.isArray(candidate.records)) {
      errors.push('El campo "records" debe ser un arreglo.');
    }

    if (
      !candidate.metadata ||
      typeof candidate.metadata !== 'object' ||
      Array.isArray(candidate.metadata)
    ) {
      errors.push('Falta el objeto "metadata".');
    } else if (Array.isArray(candidate.records)) {
      const meta = candidate.metadata as Record<string, unknown>;
      if (meta.totalRecords !== candidate.records.length) {
        errors.push(
          `Inconsistencia de integridad: metadata.totalRecords (${String(meta.totalRecords)}) no coincide con la cantidad de registros (${candidate.records.length}).`
        );
      }
    }

    if (Array.isArray(candidate.records)) {
      candidate.records.forEach((rec, index) => {
        if (!rec || typeof rec !== 'object' || Array.isArray(rec)) {
          errors.push(`Registro #${index + 1} no es un objeto válido.`);
          return;
        }
        const recordObj = rec as Record<string, unknown>;
        for (const field of REQUIRED_RECORD_STRING_FIELDS) {
          if (typeof recordObj[field] !== 'string' || !recordObj[field]) {
            errors.push(`Registro #${index + 1}: falta el campo requerido "${field}".`);
          }
        }
        if (!recordObj.createdAt) {
          errors.push(`Registro #${index + 1}: falta "createdAt".`);
        }
        if (!recordObj.updatedAt) {
          errors.push(`Registro #${index + 1}: falta "updatedAt".`);
        }
        if (!Array.isArray(recordObj.tags)) {
          errors.push(`Registro #${index + 1}: "tags" debe ser un arreglo.`);
        }
        if (typeof recordObj.isDeleted !== 'boolean') {
          errors.push(`Registro #${index + 1}: "isDeleted" debe ser booleano.`);
        }
      });
    }

    if (errors.length > 0) {
      return { valid: false, errors };
    }

    return {
      valid: true,
      data: candidate as unknown as BackupData,
      errors: [],
    };
  }

  async restoreWithMerge(backup: BackupData): Promise<RestoreResult> {
    let added = 0;
    let updated = 0;
    let skipped = 0;

    await db.transaction('rw', db.records, async () => {
      for (const rawRecord of backup.records) {
        const normalized = this.normalizeRecord(rawRecord);
        const existing = await db.records.get(normalized.id);

        if (!existing) {
          await db.records.put(normalized);
          added++;
        } else {
          const existingUpdated = new Date(existing.updatedAt).getTime();
          const incomingUpdated = normalized.updatedAt.getTime();
          if (incomingUpdated > existingUpdated) {
            await db.records.put(normalized);
            updated++;
          } else {
            skipped++;
          }
        }
      }
    });

    return {
      added,
      updated,
      skipped,
      total: backup.records.length,
    };
  }

  async restoreWithReplace(backup: BackupData): Promise<RestoreResult> {
    const normalizedRecords = backup.records.map((r) => this.normalizeRecord(r));

    await db.transaction('rw', db.records, async () => {
      await db.records.clear();
      if (normalizedRecords.length > 0) {
        await db.records.bulkPut(normalizedRecords);
      }
    });

    return {
      added: normalizedRecords.length,
      updated: 0,
      skipped: 0,
      total: normalizedRecords.length,
    };
  }

  private normalizeRecord(record: BaseRecord): BaseRecord {
    return {
      ...record,
      createdAt: new Date(record.createdAt),
      updatedAt: new Date(record.updatedAt),
    };
  }
}

export const backupService = new BackupService();

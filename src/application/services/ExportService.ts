import type { BaseRecord, ModuleType } from '@domain/entities/BaseRecord';
import type { IRecordRepository } from '@application/repositories/IRecordRepository';
import { recordRepository } from '@infrastructure/repositories/RecordRepository';

export interface BackupData {
  version: 1;
  exportedAt: string;
  records: BaseRecord[];
  metadata: {
    totalRecords: number;
    modules: string[];
    dateRange: { start: string; end: string };
  };
}

export class ExportService {
  private readonly repository: IRecordRepository;

  constructor(repository: IRecordRepository = recordRepository) {
    this.repository = repository;
  }

  async exportAll(): Promise<BackupData> {
    const records = await this.repository.getAll();
    return this.buildBackupData(records);
  }

  async exportByModules(modules: ModuleType[]): Promise<BackupData> {
    if (modules.length === 0) {
      return this.buildBackupData([]);
    }
    const allRecords = await this.repository.getAll();
    const filtered = allRecords.filter((record) =>
      modules.includes(record.moduleType)
    );
    return this.buildBackupData(filtered);
  }

  generateJson(backup: BackupData): string {
    return JSON.stringify(backup, null, 2);
  }

  downloadBackup(backup: BackupData, filename?: string): void {
    const json = this.generateJson(backup);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const datePart = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = filename ?? `diario-terapia-backup-${datePart}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  private buildBackupData(records: BaseRecord[]): BackupData {
    const modules = Array.from(new Set(records.map((r) => r.moduleType)));
    const dates = records
      .map((r) => r.localDate)
      .filter((d) => typeof d === 'string' && d.length > 0)
      .sort();

    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      records,
      metadata: {
        totalRecords: records.length,
        modules,
        dateRange: {
          start: dates[0] ?? '',
          end: dates[dates.length - 1] ?? '',
        },
      },
    };
  }
}

export const exportService = new ExportService();

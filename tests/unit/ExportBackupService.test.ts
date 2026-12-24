import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ExportService, type BackupData } from '@application/services/ExportService';
import { BackupService } from '@application/services/BackupService';
import type { IRecordRepository } from '@application/repositories/IRecordRepository';
import type { BaseRecord } from '@domain/entities/BaseRecord';

const { mockRecordsTable, mockTransaction } = vi.hoisted(() => {
  const store = new Map<string, BaseRecord>();
  const mockRecordsTable = {
    _store: store,
    get: vi.fn(async (id: string) => store.get(id)),
    put: vi.fn(async (record: BaseRecord) => {
      store.set(record.id, record);
      return record.id;
    }),
    bulkPut: vi.fn(async (records: BaseRecord[]) => {
      records.forEach((r) => store.set(r.id, r));
    }),
    clear: vi.fn(async () => {
      store.clear();
    }),
  };
  const mockTransaction = vi.fn(
    async (_mode: string, _table: unknown, fn: () => Promise<void>) => {
      await fn();
    }
  );
  return { mockRecordsTable, mockTransaction };
});

vi.mock('@infrastructure/database/db', () => ({
  db: {
    records: mockRecordsTable,
    transaction: mockTransaction,
  },
}));

const makeRecord = (overrides: Partial<BaseRecord> = {}): BaseRecord => ({
  id: 'rec-1',
  createdAt: new Date('2026-01-01T10:00:00Z'),
  updatedAt: new Date('2026-01-01T10:00:00Z'),
  localDate: '2026-01-01',
  localTime: '10:00',
  timezone: 'America/Mexico_City',
  moduleType: 'thoughts',
  recordType: 'thought-record',
  tags: ['ansiedad'],
  isDeleted: false,
  ...overrides,
});

describe('ExportService', () => {
  let mockRepo: IRecordRepository;
  let exportService: ExportService;

  beforeEach(() => {
    const records = [
      makeRecord({ id: '1', moduleType: 'thoughts', localDate: '2026-01-01' }),
      makeRecord({ id: '2', moduleType: 'habits', localDate: '2026-01-03' }),
      makeRecord({ id: '3', moduleType: 'thoughts', localDate: '2026-01-02' }),
    ];

    mockRepo = {
      getAll: vi.fn(async () => records),
      getById: vi.fn(),
      getByModuleType: vi.fn(),
      getByDateRange: vi.fn(),
      getByTag: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      softDelete: vi.fn(),
      hardDelete: vi.fn(),
      search: vi.fn(),
    };

    exportService = new ExportService(mockRepo);
  });

  it('exportAll returns all records with accurate metadata', async () => {
    const backup = await exportService.exportAll();

    expect(backup.version).toBe(1);
    expect(backup.records).toHaveLength(3);
    expect(backup.metadata.totalRecords).toBe(3);
    expect(backup.metadata.modules).toEqual(['thoughts', 'habits']);
    expect(backup.metadata.dateRange).toEqual({
      start: '2026-01-01',
      end: '2026-01-03',
    });
  });

  it('exportByModules filters records by selected modules', async () => {
    const backup = await exportService.exportByModules(['habits']);

    expect(backup.records).toHaveLength(1);
    expect(backup.records[0].id).toBe('2');
    expect(backup.metadata.totalRecords).toBe(1);
    expect(backup.metadata.modules).toEqual(['habits']);
  });

  it('exportByModules returns empty backup when no modules are selected', async () => {
    const backup = await exportService.exportByModules([]);

    expect(backup.records).toHaveLength(0);
    expect(backup.metadata.totalRecords).toBe(0);
    expect(backup.metadata.dateRange).toEqual({ start: '', end: '' });
  });

  it('generateJson serializes backup data to valid JSON', async () => {
    const backup = await exportService.exportAll();
    const json = exportService.generateJson(backup);
    const parsed = JSON.parse(json) as BackupData;

    expect(parsed.version).toBe(1);
    expect(parsed.records).toHaveLength(3);
  });
});

describe('BackupService', () => {
  let backupService: BackupService;

  beforeEach(() => {
    backupService = new BackupService();
    mockRecordsTable._store.clear();
    vi.clearAllMocks();
  });

  it('parseAndValidate rejects invalid JSON', () => {
    const result = backupService.parseAndValidate('{ invalid json');
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('JSON válido');
  });

  it('validateBackup rejects unsupported version and metadata mismatch', () => {
    const result = backupService.validateBackup({
      version: 2,
      exportedAt: '2026-01-01T00:00:00Z',
      records: [makeRecord()],
      metadata: { totalRecords: 5, modules: ['thoughts'], dateRange: { start: '', end: '' } },
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Versión'))).toBe(true);
    expect(result.errors.some((e) => e.includes('Inconsistencia'))).toBe(true);
  });

  it('validateBackup accepts a valid BackupData object', () => {
    const record = makeRecord();
    const result = backupService.validateBackup({
      version: 1,
      exportedAt: '2026-01-01T00:00:00Z',
      records: [record],
      metadata: {
        totalRecords: 1,
        modules: ['thoughts'],
        dateRange: { start: '2026-01-01', end: '2026-01-01' },
      },
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.data?.records).toHaveLength(1);
  });

  it('restoreWithMerge adds new, updates older, and skips newer records', async () => {
    // Existing records in DB
    mockRecordsTable._store.set(
      '1',
      makeRecord({ id: '1', updatedAt: new Date('2026-01-01T10:00:00Z') })
    );
    mockRecordsTable._store.set(
      '2',
      makeRecord({ id: '2', updatedAt: new Date('2026-01-05T10:00:00Z') })
    );

    const backup: BackupData = {
      version: 1,
      exportedAt: '2026-01-06T00:00:00Z',
      records: [
        // Newer than existing -> should update
        makeRecord({ id: '1', updatedAt: new Date('2026-01-02T10:00:00Z') }),
        // Older than existing -> should skip
        makeRecord({ id: '2', updatedAt: new Date('2026-01-03T10:00:00Z') }),
        // New -> should add
        makeRecord({ id: '3', updatedAt: new Date('2026-01-04T10:00:00Z') }),
      ],
      metadata: {
        totalRecords: 3,
        modules: ['thoughts'],
        dateRange: { start: '2026-01-01', end: '2026-01-01' },
      },
    };

    const result = await backupService.restoreWithMerge(backup);

    expect(result).toEqual({ added: 1, updated: 1, skipped: 1, total: 3 });
    expect(mockRecordsTable._store.size).toBe(3);
  });

  it('restoreWithReplace clears existing records and inserts backup records', async () => {
    mockRecordsTable._store.set('old-1', makeRecord({ id: 'old-1' }));

    const backup: BackupData = {
      version: 1,
      exportedAt: '2026-01-06T00:00:00Z',
      records: [makeRecord({ id: 'new-1' }), makeRecord({ id: 'new-2' })],
      metadata: {
        totalRecords: 2,
        modules: ['thoughts'],
        dateRange: { start: '2026-01-01', end: '2026-01-01' },
      },
    };

    const result = await backupService.restoreWithReplace(backup);

    expect(result).toEqual({ added: 2, updated: 0, skipped: 0, total: 2 });
    expect(mockRecordsTable.clear).toHaveBeenCalledTimes(1);
    expect(mockRecordsTable._store.has('old-1')).toBe(false);
    expect(mockRecordsTable._store.size).toBe(2);
  });
});

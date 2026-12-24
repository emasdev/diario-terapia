import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RecordRepository } from '@infrastructure/repositories/RecordRepository';
import type { BaseRecord } from '@domain/entities/BaseRecord';

const { store, mockTable } = vi.hoisted(() => {
  const store = new Map<string, BaseRecord>();
  const mockTable = {
    add: vi.fn(async (record: BaseRecord) => {
      store.set(record.id, record);
      return record.id;
    }),
    get: vi.fn(async (id: string) => store.get(id)),
    update: vi.fn(async (id: string, updates: Partial<BaseRecord>) => {
      const existing = store.get(id);
      if (!existing) return 0;
      store.set(id, { ...existing, ...updates });
      return 1;
    }),
    delete: vi.fn(async (id: string) => {
      store.delete(id);
    }),
    filter: vi.fn((predicate: (r: BaseRecord) => boolean) => ({
      toArray: async () => Array.from(store.values()).filter(predicate),
    })),
    where: vi.fn((field: keyof BaseRecord) => ({
      equals: (val: unknown) => {
        const matches = () =>
          Array.from(store.values()).filter((r) => {
            if (field === 'isDeleted' && val === 0) return !r.isDeleted;
            return r[field] === val;
          });
        return {
          toArray: async () => matches(),
          and: (predicate: (r: BaseRecord) => boolean) => ({
            toArray: async () => matches().filter(predicate),
          }),
        };
      },
    })),
    toArray: vi.fn(async () => Array.from(store.values())),
  };
  return { store, mockTable };
});

vi.mock('@infrastructure/database/db', () => ({
  db: {
    records: mockTable,
  },
}));

describe('Record Creation Integration', () => {
  let repository: RecordRepository;

  beforeEach(() => {
    store.clear();
    vi.clearAllMocks();
    repository = new RecordRepository();
  });

  it('creates a thought record and retrieves it via getAll and getByModuleType', async () => {
    const id = await repository.create({
      moduleType: 'thoughts',
      recordType: 'thought-record',
      tags: ['ansiedad', 'trabajo'],
      situation: 'Reunión importante',
    });

    expect(id).toBeTruthy();

    const all = await repository.getAll();
    expect(all).toHaveLength(1);
    expect(all[0].id).toBe(id);
    expect(all[0].moduleType).toBe('thoughts');
    expect(all[0].isDeleted).toBe(false);

    const thoughts = await repository.getByModuleType('thoughts');
    expect(thoughts).toHaveLength(1);
  });

  it('soft-deletes a record so it no longer appears in getAll', async () => {
    const id = await repository.create({
      moduleType: 'habits',
      recordType: 'habit-log',
      tags: ['sueño'],
    });

    await repository.softDelete(id);

    const all = await repository.getAll();
    expect(all).toHaveLength(0);
  });
});

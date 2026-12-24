import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsScreen } from '@presentation/screens/SettingsScreen';
import { exportService } from '@application/services/ExportService';

vi.mock('@application/services/ExportService', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@application/services/ExportService')>();
  return {
    ...actual,
    exportService: {
      exportAll: vi.fn(),
      exportByModules: vi.fn(),
      downloadBackup: vi.fn(),
      generateJson: vi.fn(),
    },
  };
});

describe('Export Integration (SettingsScreen)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('exports all records when clicking Exportar JSON', async () => {
    const user = userEvent.setup();
    vi.mocked(exportService.exportAll).mockResolvedValue({
      version: 1,
      exportedAt: '2026-01-01T00:00:00.000Z',
      records: [],
      metadata: {
        totalRecords: 0,
        modules: [],
        dateRange: { start: '', end: '' },
      },
    });

    render(<SettingsScreen />);
    await user.click(screen.getByRole('button', { name: 'Exportar JSON' }));

    await waitFor(() => {
      expect(exportService.exportAll).toHaveBeenCalledTimes(1);
      expect(exportService.downloadBackup).toHaveBeenCalledTimes(1);
      expect(
        screen.getByText(/Exportación completada \(0 registros\)/i)
      ).toBeInTheDocument();
    });
  });
});

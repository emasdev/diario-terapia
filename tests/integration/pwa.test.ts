import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('PWA Configuration Integration', () => {
  it('vite.config.ts configures VitePWA with standalone manifest and icons', () => {
    const viteConfigPath = path.resolve(process.cwd(), 'vite.config.ts');
    const content = fs.readFileSync(viteConfigPath, 'utf-8');

    expect(content).toContain('VitePWA');
    expect(content).toContain('standalone');
    expect(content).toContain('Diario-Terapia');
  });

  it('index.html includes viewport meta tag for mobile PWA', () => {
    const indexPath = path.resolve(process.cwd(), 'index.html');
    const content = fs.readFileSync(indexPath, 'utf-8');

    expect(content).toContain('name="viewport"');
  });
});

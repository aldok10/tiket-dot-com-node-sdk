import * as pkg from '@aldok10/nestjs-tiket-sdk';
import { TIKET_MODULE_OPTIONS } from '@aldok10/nestjs-tiket-sdk/tiket.constants';
import { describe, expect, it } from 'vitest';

describe('nestjs-tiket-sdk index exports', () => {
  it.each([
    'TIKET_MODULE_OPTIONS',
    'TiketModule',
    'TiketHttpService',
    'TiketHttpClient',
    'TiketApiError',
    'TiketSdk',
    'TiketEmployeeService',
  ])('exports %s', (name) => {
    expect((pkg as any)[name]).toBeDefined();
  });

  it('TIKET_MODULE_OPTIONS is a symbol', () => {
    expect(typeof TIKET_MODULE_OPTIONS).toBe('symbol');
    expect(TIKET_MODULE_OPTIONS).toBe(pkg.TIKET_MODULE_OPTIONS);
  });
});

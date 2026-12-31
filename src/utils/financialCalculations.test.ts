import { describe, it, expect } from 'vitest';
import { convertToINR, getFinancialRecords } from './financialCalculations';
import type { Filing } from '../types/filings';

function createAccount(overrides: Partial<Filing> = {}): Filing {
  return {
    id: 'A1',
    form: 'Accounts',
    filed: '2024-10-01',
    financial_year: '2023-24',
    unit: 'crores',
    revenue: 10,
    profit: 2,
    ...overrides,
  };
}

describe('convertToINR', () => {
  it('converts rupees correctly', () => {
    expect(convertToINR(250, 'rupees')).toBe(250);
  });

  it('converts lakhs correctly', () => {
    expect(convertToINR(2, 'lakhs')).toBe(200000);
  });

  it('converts crores correctly', () => {
    expect(convertToINR(1.5, 'crores')).toBe(15000000);
  });

  it('handles whitespace and uppercase units', () => {
    expect(convertToINR(2, ' LAKHS ')).toBe(200000);
  });

  it('throws an error for an unknown unit', () => {
    expect(() => convertToINR(10, 'dollars')).toThrow();
  });

  it('throws an error for invalid numeric values', () => {
    expect(() => convertToINR(Number.NaN, 'rupees')).toThrow();
    expect(() => convertToINR(Number.POSITIVE_INFINITY, 'rupees')).toThrow();
  });
});

describe('getFinancialRecords', () => {
  it('converts account values into INR', () => {
    const records = getFinancialRecords([
      createAccount({ revenue: 2, profit: 0.5, unit: 'crores' }),
    ]);

    expect(records).toHaveLength(1);
    expect(records[0].revenue).toBe(20000000);
    expect(records[0].profit).toBe(5000000);
  });

  it('prefers a revised filing over the original filing', () => {
    const original = createAccount({
      id: 'A1',
      revenue: 5,
      note: 'Original',
    });

    const revised = createAccount({
      id: 'A2',
      revenue: 8,
      note: 'Revised',
    });

    const records = getFinancialRecords([original, revised]);

    expect(records).toHaveLength(1);
    expect(records[0].filingId).toBe('A2');
    expect(records[0].revenue).toBe(80000000);
  });

  it('keeps the latest revised filing when multiple revisions exist', () => {
    const firstRevision = createAccount({
      id: 'A2',
      filed: '2024-10-01',
      note: 'Revised',
      revenue: 8,
    });

    const latestRevision = createAccount({
      id: 'A3',
      filed: '2024-12-01',
      note: 'Revised',
      revenue: 12,
    });

    const records = getFinancialRecords([
      firstRevision,
      latestRevision,
    ]);

    expect(records).toHaveLength(1);
    expect(records[0].filingId).toBe('A3');
    expect(records[0].revenue).toBe(120000000);
  });

  it('preserves negative profit values', () => {
    const records = getFinancialRecords([
      createAccount({ profit: -1.5 }),
    ]);

    expect(records[0].profit).toBe(-15000000);
  });

  it('sorts financial records by financial year', () => {
    const records = getFinancialRecords([
      createAccount({ id: 'A2', financial_year: '2022-23' }),
      createAccount({ id: 'A3', financial_year: '2024-25' }),
      createAccount({ id: 'A1', financial_year: '2021-22' }),
    ]);

    expect(records.map(record => record.year)).toEqual([
      '2021-22',
      '2022-23',
      '2024-25',
    ]);
  });

  it('ignores non-account filings', () => {
    const records = getFinancialRecords([
      createAccount({ form: 'Director' }),
    ]);

    expect(records).toHaveLength(0);
  });

  it('ignores records with missing financial data', () => {
    const records = getFinancialRecords([
      createAccount({ revenue: undefined }),
      createAccount({ profit: undefined }),
      createAccount({ financial_year: null }),
    ]);

    expect(records).toHaveLength(0);
  });

  it('ignores records with invalid numeric values', () => {
    const records = getFinancialRecords([
      createAccount({ revenue: Number.NaN }),
      createAccount({ profit: Number.POSITIVE_INFINITY }),
    ]);

    expect(records).toHaveLength(0);
  });
});
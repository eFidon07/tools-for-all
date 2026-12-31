import { describe, expect, it } from 'vitest';
import { numberError, parseNumber, tidy, type Field } from '@/lib/fields';

const moneyField: Field = { id: 'x', label: 'X', kind: 'money' };
const percentField: Field = { id: 'x', label: 'X', kind: 'percent' };

describe('parseNumber', () => {
  it.each([
    ['500,000', 500_000], ['₦500,000.50', 500_000.5], ['500k', 500_000], ['1.2m', 1_200_000], ['1.1 million', 1_100_000],
    ['N250k', 250_000], ['NGN 70,000', 70_000], ['$1,200', 1200], ['-5', -5], ['', 0], ['.5', 0.5], ['5.', 5],
    ['1.234,50', 1234.5], ['1.500.000', 1_500_000], ['1 234 567', 1_234_567], ['12,34,567', 1_234_567], ['5 lakh', 500_000], ['2 crore', 20_000_000], ['€50', 50], ['GH₵ 20', 20], ['kr 300', 300], ['R$ 1.200,00', 1200],
  ])('reads %s', (text, value) => expect(parseNumber(text)).toBe(value));
  it.each(['abc', '1.2.3', '5 apples', '1-2', '1e5', 'k', '1,5', '500,00', '1.5,000'])('refuses %s', (text) => expect(parseNumber(text)).toBeNull());
  it('accepts a percent sign but not k or m on percentages', () => {
    expect(parseNumber('7.5%', 'percent')).toBe(7.5);
    expect(parseNumber('7k', 'percent')).toBeNull();
  });
});

describe('numberError', () => {
  it('asks for a dot when a comma could mean two things', () => expect(numberError(moneyField, '500,00')).toMatch(/dot for decimals/));
  it('refuses negatives instead of dropping the sign', () => expect(numberError(moneyField, '-5')).toMatch(/below 0/));
  it('keeps percentages to 100', () => {
    expect(numberError(percentField, '101')).toMatch(/more than 100%/);
    expect(numberError(percentField, '100')).toBeNull();
  });
  it('respects limits and whole numbers', () => {
    expect(numberError({ ...moneyField, kind: 'number', min: 1 }, '0')).toMatch(/at least 1/);
    expect(numberError({ ...moneyField, kind: 'number', whole: true }, '1.5')).toMatch(/whole/);
  });
});

it('tidy expands shorthand and leaves mistakes alone', () => {
  expect(tidy(moneyField, '1.2m')).toBe('1,200,000');
  expect(tidy(moneyField, '12x')).toBe('12x');
  expect(tidy(moneyField, '')).toBe('');
});

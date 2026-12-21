import { expect, test } from 'vite-plus/test';
import { formatJam, formatRating, formatRupiah, formatTanggal } from './format';

test('formatRupiah', () => {
    expect(formatRupiah(185000)).toBe('Rp185.000');
    expect(formatRupiah(0)).toBe('Rp0');
    expect(formatRupiah(1250000)).toBe('Rp1.250.000');
});

test('formatTanggal', () => {
    expect(formatTanggal('2026-12-22', { weekday: true })).toBe(
        'Sel, 22 Des 2026',
    );
    expect(formatTanggal('2026-12-18')).toBe('18 Des 2026');
});

test('formatJam', () => {
    expect(formatJam('09:00')).toBe('09.00 WIB');
    expect(formatJam('09:00', { wib: false })).toBe('09.00');
});

test('formatRating', () => {
    expect(formatRating(4.9)).toBe('4,9');
    expect(formatRating(5)).toBe('5,0');
});

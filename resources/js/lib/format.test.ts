import { expect, test } from 'vite-plus/test';
import {
    formatJam,
    formatRating,
    formatRupiah,
    formatTanggal,
    hariSingkat,
    nurseInitials,
    sapaan,
} from './format';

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

test('formatTanggal tanpa tahun', () => {
    expect(formatTanggal('2026-12-22', { year: false })).toBe('22 Des');
    expect(formatTanggal('2026-12-22', { weekday: true, year: false })).toBe(
        'Sel, 22 Des',
    );
});

test('hariSingkat', () => {
    expect(hariSingkat('2026-12-22')).toBe('Sel');
    expect(hariSingkat('2026-12-27')).toBe('Min');
});

test('formatJam', () => {
    expect(formatJam('09:00')).toBe('09.00 WIB');
    expect(formatJam('09:00', { wib: false })).toBe('09.00');
});

test('formatRating', () => {
    expect(formatRating(4.9)).toBe('4,9');
    expect(formatRating(5)).toBe('5,0');
});

test('nurseInitials membuang gelar depan dan belakang', () => {
    expect(nurseInitials('Ners Budi Santoso, S.Kep')).toBe('BS');
    expect(nurseInitials('dr. Rina Kartika')).toBe('RK');
    expect(nurseInitials('NERS siti aminah lestari')).toBe('SL');
    expect(nurseInitials('Dr. Andi')).toBe('A');
    expect(nurseInitials('Ners')).toBe('N');
});

test('sapaan mengikuti jam', () => {
    expect(sapaan(4)).toBe('Selamat pagi');
    expect(sapaan(10)).toBe('Selamat pagi');
    expect(sapaan(11)).toBe('Selamat siang');
    expect(sapaan(14)).toBe('Selamat siang');
    expect(sapaan(15)).toBe('Selamat sore');
    expect(sapaan(17)).toBe('Selamat sore');
    expect(sapaan(18)).toBe('Selamat malam');
    expect(sapaan(3)).toBe('Selamat malam');
});

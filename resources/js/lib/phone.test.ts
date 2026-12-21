import { expect, test } from 'vite-plus/test';
import { normalizePhone } from './phone';

test('normalizePhone menerima awalan 0, 62, dan +62', () => {
    expect(normalizePhone('0812-3456-7890')).toBe('+6281234567890');
    expect(normalizePhone('62 812 3456 7890')).toBe('+6281234567890');
    expect(normalizePhone('+6281234567890')).toBe('+6281234567890');
    expect(normalizePhone('(0812) 3456.7890')).toBe('+6281234567890');
});

test('normalizePhone menolak nomor tidak valid', () => {
    expect(normalizePhone('021555123')).toBeNull();
    expect(normalizePhone('08123')).toBeNull();
    expect(normalizePhone('')).toBeNull();
});

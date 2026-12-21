import { expect, test } from 'vite-plus/test';
import { sumFees } from './booking';

test('sumFees menjumlah amount non-null (diskon negatif)', () => {
    expect(
        sumFees([
            { label: 'Perawatan luka', amount: 185000 },
            { label: 'Transport', amount: null, note: 'Gratis' },
            { label: 'Promo', amount: -27750 },
        ]),
    ).toBe(157250);
});

test('sumFees kosong', () => {
    expect(sumFees([])).toBe(0);
});

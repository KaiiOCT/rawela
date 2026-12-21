import { expect, test } from 'vite-plus/test';
import {
    applyPromo,
    feesWithDiscount,
    formatCountdown,
    mobileFees,
    NO_PROMO,
    sumFees,
} from './booking';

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

test('applyPromo SEHAT15 (trim + huruf besar) → diskon 15%', () => {
    expect(applyPromo(' sehat15 ', 185000)).toEqual({
        valid: true,
        discount: 27750,
        message: 'SEHAT15 terpasang · hemat Rp27.750',
    });
});

test('applyPromo kode tak dikenal dan kosong', () => {
    expect(applyPromo('XYZ', 185000)).toEqual({
        valid: false,
        discount: 0,
        message: 'Kode promo tidak ditemukan',
    });
    expect(applyPromo('', 185000).message).toBe('');
    expect(applyPromo('   ', 185000).valid).toBe(false);
});

test('formatCountdown', () => {
    expect(formatCountdown(1721)).toBe('28:41');
    expect(formatCountdown(0)).toBe('00:00');
    expect(formatCountdown(-5)).toBe('00:00');
    expect(formatCountdown(65)).toBe('01:05');
});

test('feesWithDiscount menambah satu baris promo bila ada diskon', () => {
    const fees = [{ label: 'Perawatan luka', amount: 185000 }];

    expect(feesWithDiscount(fees)).toBe(fees);
    expect(feesWithDiscount(fees, 0)).toBe(fees);

    const withPromo = feesWithDiscount(fees, -27750);

    expect(withPromo).toEqual([
        ...fees,
        { label: 'Promo SEHAT15 (15%)', amount: -27750 },
    ]);
    expect(sumFees(withPromo)).toBe(157250);
});

test('mobileFees membuang baris bertanda hideOnMobile, bukan berdasarkan label', () => {
    const fees = [
        { label: 'Perawatan luka', amount: 185000 },
        { label: 'Alat medis dasar', amount: null, note: 'Termasuk' },
        {
            label: 'Peralatan',
            amount: null,
            note: 'Termasuk',
            hideOnMobile: true,
        },
    ];

    expect(mobileFees(fees).map((f) => f.label)).toEqual([
        'Perawatan luka',
        'Alat medis dasar',
    ]);
});

test('NO_PROMO = hasil kode kosong (tanpa diskon, tanpa pesan)', () => {
    expect(NO_PROMO).toEqual(applyPromo('', 185000));
});

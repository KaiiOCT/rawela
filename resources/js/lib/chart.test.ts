import { expect, test } from 'vite-plus/test';
import { barHeights } from './chart';

test('barHeights: persentase dari nilai maksimum', () => {
    expect(barHeights([38, 51, 25.5])).toEqual([(38 / 51) * 100, 100, 50]);
});

test('barHeights: maksimum 0 atau kosong tidak menghasilkan NaN', () => {
    expect(barHeights([0, 0])).toEqual([0, 0]);
    expect(barHeights([])).toEqual([]);
});

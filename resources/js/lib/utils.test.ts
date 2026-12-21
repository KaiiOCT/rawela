import { expect, test } from 'vite-plus/test';
import { cn } from './utils';

test('cn mengenali token teks kustom sebagai ukuran, bukan warna', () => {
    expect(cn('text-caption text-slate-600')).toBe(
        'text-caption text-slate-600',
    );
    expect(cn('text-sm', 'text-body-sm')).toBe('text-body-sm');
});

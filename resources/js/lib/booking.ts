import { formatTanggal } from '@/lib/format';
import type { Fee } from '@/types/rawela';

/** Jumlah semua amount non-null; diskon disimpan sebagai angka negatif. */
export function sumFees(fees: Fee[]): number {
    return fees.reduce((total, fee) => total + (fee.amount ?? 0), 0);
}

/** "Sel, 22 Des · 09.00" untuk bar ringkas mobile. */
export function ringkasWaktu(date: string, time: string): string {
    return `${formatTanggal(date, { weekday: true }).replace(/ \d{4}$/, '')} · ${time}`;
}

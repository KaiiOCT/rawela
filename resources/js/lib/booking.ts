import { formatJam, formatRupiah, formatTanggal } from '@/lib/format';
import type { Fee } from '@/types/rawela';

/** Jumlah semua amount non-null; diskon disimpan sebagai angka negatif. */
export function sumFees(fees: Fee[]): number {
    return fees.reduce((total, fee) => total + (fee.amount ?? 0), 0);
}

/** "Sel, 22 Des · 09.00" untuk bar ringkas mobile. */
export function ringkasWaktu(date: string, time: string): string {
    return `${formatTanggal(date, { weekday: true }).replace(/ \d{4}$/, '')} · ${formatJam(time, { wib: false })}`;
}

const PROMO_CODE = 'SEHAT15';
const PROMO_RATE = 0.15;

/** Satu-satunya label baris promo (layout + kartu ringkasan memakai helper `feesWithDiscount`). */
export const PROMO_LABEL = 'Promo SEHAT15 (15%)';

/** Tambah baris promo (amount negatif) ke daftar biaya; tanpa diskon, daftar dikembalikan apa adanya. */
export function feesWithDiscount(fees: Fee[], discount?: number): Fee[] {
    return discount
        ? [...fees, { label: PROMO_LABEL, amount: discount }]
        : fees;
}

export type PromoResult = {
    valid: boolean;
    discount: number;
    message: string;
};

/** Validasi kode promo demo. `discount` positif (potongan), bukan negatif. */
export function applyPromo(code: string, subtotal: number): PromoResult {
    const normalized = code.trim().toUpperCase();

    if (normalized === '') {
        return { valid: false, discount: 0, message: '' };
    }

    if (normalized === PROMO_CODE) {
        const discount = Math.round(subtotal * PROMO_RATE);

        return {
            valid: true,
            discount,
            message: `${PROMO_CODE} terpasang · hemat ${formatRupiah(discount)}`,
        };
    }

    return { valid: false, discount: 0, message: 'Kode promo tidak ditemukan' };
}

/** Detik → "MM:SS" (tidak pernah negatif). */
export function formatCountdown(seconds: number): string {
    const s = Math.max(0, Math.floor(seconds));

    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

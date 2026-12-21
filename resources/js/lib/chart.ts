/** Tinggi tiap batang sebagai persentase (0-100) dari nilai terbesar; maksimum 0 → semua 0. */
export function barHeights(amounts: number[]): number[] {
    const max = Math.max(0, ...amounts);

    return amounts.map((amount) => (max > 0 ? (amount / max) * 100 : 0));
}

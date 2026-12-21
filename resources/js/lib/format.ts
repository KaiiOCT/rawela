/** Nama hari singkat, indeks = `Date.getUTCDay()`. */
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const BULAN = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
];

export function formatRupiah(amount: number): string {
    return (
        'Rp' + String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    );
}

/** "2026-12-22" → "Sel". */
export function hariSingkat(iso: string): string {
    const [y, m, d] = iso.split('-').map(Number);

    return HARI[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** "22 Des 2026"; `weekday` menambah "Sel, ", `year: false` membuang tahun. */
export function formatTanggal(
    iso: string,
    opts: { weekday?: boolean; year?: boolean } = {},
): string {
    const [y, m, d] = iso.split('-').map(Number);
    const text = `${d} ${BULAN[m - 1]}${opts.year === false ? '' : ` ${y}`}`;

    return opts.weekday ? `${hariSingkat(iso)}, ${text}` : text;
}

/** "09:00" → "09.00 WIB" (atau "09.00" dengan `wib: false`). */
export function formatJam(hhmm: string, opts: { wib?: boolean } = {}): string {
    const jam = hhmm.replace(':', '.');

    return opts.wib === false ? jam : `${jam} WIB`;
}

export function formatRating(rating: number): string {
    return rating.toFixed(1).replace('.', ',');
}

/** Inisial nama tenaga medis tanpa gelar: "Ners Budi Santoso, S.Kep" → "BS". */
export function nurseInitials(name: string): string {
    const words = name
        .split(',')[0]
        .replace(/^(ners|dr\.)\s+/i, '')
        .split(/\s+/)
        .filter(Boolean);
    const first = words[0]?.[0] ?? '';
    const last = words.length > 1 ? words[words.length - 1][0] : '';

    return (first + last).toUpperCase();
}

/** Sapaan menurut jam (0–23): pagi 04–10, siang 11–14, sore 15–17, malam selainnya. */
export function sapaan(jam: number): string {
    if (jam >= 4 && jam < 11) return 'Selamat pagi';
    if (jam >= 11 && jam < 15) return 'Selamat siang';
    if (jam >= 15 && jam < 18) return 'Selamat sore';

    return 'Selamat malam';
}

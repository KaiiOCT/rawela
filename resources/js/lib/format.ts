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

export function formatTanggal(
    iso: string,
    opts: { weekday?: boolean } = {},
): string {
    const [y, m, d] = iso.split('-').map(Number);
    const text = `${d} ${BULAN[m - 1]} ${y}`;

    return opts.weekday
        ? `${HARI[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${text}`
        : text;
}

export function formatJam(hhmm: string): string {
    return `${hhmm.replace(':', '.')} WIB`;
}

export function formatRating(rating: number): string {
    return rating.toFixed(1).replace('.', ',');
}

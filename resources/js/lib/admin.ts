import type {
    AdminNurse,
    AdminPatient,
    AdminReview,
    AdminTransaction,
    AdminVisit,
    Order,
    OrderStatus,
} from '@/types/rawela';

export type StatusFilter = OrderStatus | 'all';

export function filterOrders(
    orders: Order[],
    status: StatusFilter,
    query: string,
): Order[] {
    const q = query.trim().replace(/^#/, '').toLowerCase();

    return orders.filter(
        (o) =>
            (status === 'all' || o.status === status) &&
            (!q ||
                [o.code, o.patient, o.service].some((f) =>
                    f.toLowerCase().includes(q),
                )),
    );
}

/** Jumlah per nilai `status` (+ `all`); dipakai tab status. */
export function countBy(items: { status: string }[]): Record<string, number> {
    const counts: Record<string, number> = { all: items.length };

    for (const i of items) {
        counts[i.status] = (counts[i.status] ?? 0) + 1;
    }

    return counts;
}

export const countByStatus = (orders: Order[]): Record<string, number> =>
    countBy(orders);

/** Kunjungan satu hari urut jam (HH:mm urut leksikal); input tidak diubah. */
export function visitsForDay(visits: AdminVisit[]): AdminVisit[] {
    return [...visits].sort((a, b) => a.time.localeCompare(b.time));
}

const has = (q: string, fields: string[]) =>
    !q || fields.some((f) => f.toLowerCase().includes(q));

export function filterNurses(
    nurses: AdminNurse[],
    status: AdminNurse['status'] | 'all',
    query: string,
): AdminNurse[] {
    const q = query.trim().toLowerCase();

    return nurses.filter(
        (n) => (status === 'all' || n.status === status) && has(q, [n.name]),
    );
}

const HARI_INI = '2026-12-22'; // tanggal demo; ganti dengan tanggal server saat ada backend

/** STR habis dalam 30 hari atau kurang dari hari ini (termasuk yang sudah lewat). */
export function strExpiringSoon(strExpiry: string, today = HARI_INI): boolean {
    return (Date.parse(strExpiry) - Date.parse(today)) / 86_400_000 <= 30;
}

export function filterPatients(
    patients: AdminPatient[],
    query: string,
): AdminPatient[] {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, '');

    return patients.filter(
        (p) =>
            has(q, [p.name, p.area, p.phone]) ||
            (digits !== '' && p.phone.replace(/\D/g, '').includes(digits)),
    );
}

export type RatingFilter = 'all' | 'followup' | 1 | 2 | 3 | 4 | 5;

export const needsFollowUp = (r: AdminReview): boolean =>
    r.rating <= 3 && !r.replied;

export function filterReviews(
    reviews: AdminReview[],
    filter: RatingFilter,
): AdminReview[] {
    if (filter === 'all') {
        return reviews;
    }

    return reviews.filter((r) =>
        filter === 'followup' ? needsFollowUp(r) : r.rating === filter,
    );
}

export function ratingSummary(reviews: AdminReview[]): {
    average: number;
    total: number;
    counts: Record<1 | 2 | 3 | 4 | 5, number>;
} {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;

    for (const r of reviews) {
        counts[r.rating as 1 | 2 | 3 | 4 | 5]++;
        sum += r.rating;
    }

    const total = reviews.length;

    return {
        average: total ? Math.round((sum / total) * 10) / 10 : 0,
        total,
        counts,
    };
}

export function filterTransactions(
    transactions: AdminTransaction[],
    status: AdminTransaction['status'] | 'all',
): AdminTransaction[] {
    return status === 'all'
        ? transactions
        : transactions.filter((t) => t.status === status);
}

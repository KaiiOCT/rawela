import { Head } from '@inertiajs/react';
import { Star } from 'lucide-react';
import { useState } from 'react';
import EmptyState from '@/components/rawela/admin/empty-state';
import FilterTabs from '@/components/rawela/admin/filter-tabs';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/layouts/admin-layout';
import { filterReviews, needsFollowUp, ratingSummary } from '@/lib/admin';
import type { RatingFilter } from '@/lib/admin';
import { formatRating, formatTanggal } from '@/lib/format';
import type { AdminReview } from '@/types/rawela';

const filters: { value: RatingFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 5, label: '5 bintang' },
    { value: 4, label: '4 bintang' },
    { value: 3, label: '3 bintang' },
    { value: 2, label: '2 bintang' },
    { value: 1, label: '1 bintang' },
    { value: 'followup', label: 'Perlu tindak lanjut' },
];

function Stars({
    rating,
    decorative,
}: {
    rating: number;
    decorative?: boolean;
}) {
    return (
        <span
            className="inline-flex items-center gap-0.5"
            aria-hidden={decorative || undefined}
        >
            <span className="sr-only">{rating} dari 5 bintang</span>
            {[1, 2, 3, 4, 5].map((i) => (
                <Star
                    key={i}
                    aria-hidden="true"
                    className={
                        i <= rating
                            ? 'size-4 fill-warning text-warning'
                            : 'size-4 text-slate-300'
                    }
                />
            ))}
        </span>
    );
}

export default function AdminUlasan({
    user,
    reviews,
}: {
    user: { name: string; subtitle: string };
    reviews: AdminReview[];
}) {
    const [filter, setFilter] = useState<RatingFilter>('all');
    const summary = ratingSummary(reviews);
    const rows = filterReviews(reviews, filter);
    const followUps = reviews.filter(needsFollowUp).length;

    return (
        <AdminLayout user={user} title="Ulasan" active="ulasan">
            <Head title="Ulasan" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Ulasan
                </h1>
                <p className="text-[15px] text-slate-600">
                    {summary.total} ulasan · {followUps} perlu tindak lanjut
                </p>
            </div>

            <section
                aria-label="Ringkasan rating"
                className="flex min-w-0 flex-col gap-6 rounded-lg bg-white p-5 sm:flex-row sm:items-center lg:p-6"
            >
                <div className="flex flex-col items-start gap-1 sm:w-44">
                    <span className="font-heading text-5xl leading-none font-bold text-slate-900">
                        {formatRating(summary.average)}
                    </span>
                    <Stars rating={Math.round(summary.average)} decorative />
                    <span className="text-sm text-slate-600">
                        dari {summary.total} ulasan
                    </span>
                </div>
                <ul className="flex min-w-0 flex-1 flex-col gap-2">
                    {([5, 4, 3, 2, 1] as const).map((n) => (
                        <li key={n} className="flex items-center gap-3 text-sm">
                            <span className="w-16 shrink-0 text-slate-900">
                                {n} bintang
                            </span>
                            <div
                                aria-hidden="true"
                                className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100"
                            >
                                <div
                                    style={{
                                        width: `${summary.total ? (summary.counts[n] / summary.total) * 100 : 0}%`,
                                    }}
                                    className="h-full rounded-full bg-primary-800"
                                />
                            </div>
                            <span className="w-6 shrink-0 text-right font-semibold text-slate-900">
                                {summary.counts[n]}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <section
                aria-label="Daftar ulasan"
                className="flex min-w-0 flex-col gap-4"
            >
                <FilterTabs
                    label="Filter ulasan"
                    options={filters}
                    value={filter}
                    onChange={setFilter}
                />
                {rows.length === 0 ? (
                    <div className="rounded-lg bg-white">
                        <EmptyState
                            message="Tidak ada ulasan yang cocok"
                            onReset={() => setFilter('all')}
                        />
                    </div>
                ) : (
                    <ul className="flex min-w-0 flex-col gap-3">
                        {rows.map((r) => (
                            <li
                                key={r.id}
                                className="flex min-w-0 flex-col gap-3 rounded-lg bg-white p-5 lg:p-6"
                            >
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                    <Stars rating={r.rating} />
                                    <span className="text-sm text-slate-600">
                                        {formatTanggal(r.date)}
                                    </span>
                                    {needsFollowUp(r) && (
                                        <Badge variant="warning">
                                            Perlu tindak lanjut
                                        </Badge>
                                    )}
                                    {r.replied && (
                                        <Badge variant="outline">
                                            Sudah dibalas
                                        </Badge>
                                    )}
                                </div>
                                <p className="text-[15px] text-slate-900">
                                    {r.text}
                                </p>
                                <p className="text-sm text-slate-600">
                                    <span className="font-semibold text-slate-900">
                                        {r.patient}
                                    </span>
                                    {' · '}
                                    {r.nurse}
                                    {' · '}
                                    {r.service}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AdminLayout>
    );
}

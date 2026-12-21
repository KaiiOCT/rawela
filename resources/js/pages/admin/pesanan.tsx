import { Head } from '@inertiajs/react';
import { useState } from 'react';
import EmptyState from '@/components/rawela/admin/empty-state';
import FilterTabs from '@/components/rawela/admin/filter-tabs';
import SearchBox from '@/components/rawela/admin/search-box';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import AdminLayout from '@/layouts/admin-layout';
import { countByStatus, filterOrders } from '@/lib/admin';
import type { StatusFilter } from '@/lib/admin';
import { formatJam, formatRupiah, formatTanggal } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Order } from '@/types/rawela';

const tabs: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'unpaid', label: 'Belum dibayar' },
    { value: 'paid', label: 'Dibayar' },
    { value: 'assigned', label: 'Ditugaskan' },
    { value: 'on_the_way', label: 'Dalam perjalanan' },
    { value: 'in_progress', label: 'Berlangsung' },
    { value: 'done', label: 'Selesai' },
    { value: 'cancelled', label: 'Dibatalkan' },
];

const th = 'px-4 py-3 text-left text-[13px] font-semibold text-slate-600';
const td = 'px-4 text-sm';

export default function AdminPesanan({
    user,
    orders,
}: {
    user: { name: string; subtitle: string };
    orders: Order[];
}) {
    const [status, setStatus] = useState<StatusFilter>('all');
    const [query, setQuery] = useState('');
    const counts = countByStatus(orders);
    const dates = orders.map((o) => o.date).sort();
    const range = dates.length
        ? dates[0] === dates[dates.length - 1]
            ? formatTanggal(dates[0])
            : `${formatTanggal(dates[0])} – ${formatTanggal(dates[dates.length - 1])}`
        : '-';
    const rows = filterOrders(orders, status, query);
    const reset = () => {
        setStatus('all');
        setQuery('');
    };

    return (
        <AdminLayout user={user} title="Pesanan" active="pesanan">
            <Head title="Pesanan" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Pesanan
                </h1>
                <p className="text-[15px] text-slate-600">
                    {orders.length} pesanan · {range}
                </p>
            </div>

            <section
                aria-label="Daftar pesanan"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <div className="flex min-w-0 flex-col gap-4 p-5 lg:p-6">
                    <FilterTabs
                        label="Filter status pesanan"
                        options={tabs.map((t) => ({
                            ...t,
                            count: counts[t.value] ?? 0,
                        }))}
                        value={status}
                        onChange={setStatus}
                    />
                    <SearchBox
                        label="Cari kode, pasien, atau layanan"
                        value={query}
                        onChange={setQuery}
                    />
                </div>

                {rows.length === 0 ? (
                    <EmptyState
                        message="Tidak ada pesanan yang cocok"
                        onReset={reset}
                    />
                ) : (
                    <div
                        role="region"
                        aria-label="Tabel pesanan"
                        tabIndex={0}
                        className="overflow-x-auto rounded-b-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
                    >
                        <table className="w-full min-w-[960px] border-collapse">
                            <caption className="sr-only">
                                Daftar pesanan, {rows.length} ditampilkan
                            </caption>
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className={th}>
                                        Kode
                                    </th>
                                    <th scope="col" className={th}>
                                        Pasien
                                    </th>
                                    <th scope="col" className={th}>
                                        Layanan
                                    </th>
                                    <th scope="col" className={th}>
                                        Jadwal
                                    </th>
                                    <th scope="col" className={th}>
                                        Tenaga medis
                                    </th>
                                    <th scope="col" className={th}>
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className={cn(th, 'text-right')}
                                    >
                                        Total
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((o) => (
                                    <tr
                                        key={o.code}
                                        className="h-14 border-t border-slate-200"
                                    >
                                        <th
                                            scope="row"
                                            className={`${td} text-left font-semibold whitespace-nowrap text-slate-900`}
                                        >
                                            #{o.code}
                                        </th>
                                        <td className={`${td} text-slate-900`}>
                                            {o.patient}
                                        </td>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-900`}
                                        >
                                            {o.service}
                                        </td>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-600`}
                                        >
                                            {formatTanggal(o.date)} ·{' '}
                                            {formatJam(o.time, { wib: false })}
                                        </td>
                                        <td
                                            className={cn(
                                                td,
                                                'whitespace-nowrap',
                                                o.nurse
                                                    ? 'text-slate-900'
                                                    : 'text-slate-600 italic',
                                            )}
                                        >
                                            {o.nurse ?? 'Belum ditugaskan'}
                                        </td>
                                        <td className={td}>
                                            <VisitStatusBadge
                                                status={o.status}
                                            />
                                        </td>
                                        <td
                                            className={`${td} text-right font-semibold whitespace-nowrap text-slate-900`}
                                        >
                                            {formatRupiah(o.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </AdminLayout>
    );
}

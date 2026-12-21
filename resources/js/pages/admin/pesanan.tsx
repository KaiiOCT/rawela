import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AdminTable, { td } from '@/components/rawela/admin/admin-table';
import EmptyState from '@/components/rawela/admin/empty-state';
import FilterTabs from '@/components/rawela/admin/filter-tabs';
import SearchBox from '@/components/rawela/admin/search-box';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import AdminLayout from '@/layouts/admin-layout';
import { countBy, filterOrders } from '@/lib/admin';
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

export default function AdminPesanan({ orders }: { orders: Order[] }) {
    const [status, setStatus] = useState<StatusFilter>('all');
    const [query, setQuery] = useState('');
    const counts = countBy(orders);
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
        <AdminLayout
            title="Pesanan"
            subtitle={`${orders.length} pesanan · ${range}`}
            active="pesanan"
        >
            <Head title="Pesanan" />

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
                    <AdminTable
                        label="Tabel pesanan"
                        caption={`Daftar pesanan, ${rows.length} ditampilkan`}
                        columns={[
                            'Kode',
                            'Pasien',
                            'Layanan',
                            'Jadwal',
                            'Tenaga medis',
                            'Status',
                            { label: 'Total', right: true },
                        ]}
                    >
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
                                    <VisitStatusBadge status={o.status} />
                                </td>
                                <td
                                    className={`${td} text-right font-semibold whitespace-nowrap text-slate-900`}
                                >
                                    {formatRupiah(o.amount)}
                                </td>
                            </tr>
                        ))}
                    </AdminTable>
                )}
            </section>
        </AdminLayout>
    );
}

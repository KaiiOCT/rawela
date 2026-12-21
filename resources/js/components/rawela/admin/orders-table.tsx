import { Link } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import AdminTable, { td } from '@/components/rawela/admin/admin-table';
import EmptyState from '@/components/rawela/admin/empty-state';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import { filterOrders } from '@/lib/admin';
import { formatJam, formatTanggal } from '@/lib/format';
import { pesanan } from '@/routes/admin';
import type { Order } from '@/types/rawela';

/** Tabel pesanan hari ini dengan kotak cari; tabel scroll horizontal di dalam kartu. */
export default function OrdersTable({ orders }: { orders: Order[] }) {
    const [query, setQuery] = useState('');
    const rows = filterOrders(orders, 'all', query);

    return (
        <section
            aria-labelledby="orders-title"
            className="flex min-w-0 flex-col rounded-lg bg-white"
        >
            <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-6">
                <h2
                    id="orders-title"
                    className="font-heading text-lg font-semibold text-slate-900"
                >
                    Pesanan hari ini
                </h2>
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
                    <label className="flex h-12 w-full items-center gap-2.5 rounded-md border border-slate-300 bg-white px-4 focus-ring-within sm:w-[280px]">
                        <Search
                            className="size-5 shrink-0 text-slate-500"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            aria-label="Cari kode atau nama pasien"
                            placeholder="Cari kode atau nama pasien"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
                        />
                    </label>
                    <Link
                        href={pesanan().url}
                        className="inline-flex h-11 items-center justify-center self-start rounded-full px-1 font-semibold text-primary-700 focus-ring outline-none hover:underline"
                    >
                        Lihat semua
                    </Link>
                </div>
            </div>
            <AdminTable
                label="Tabel pesanan hari ini"
                caption="Pesanan hari ini"
                minWidth="min-w-[820px]"
                columns={['Kode', 'Pasien', 'Layanan', 'Jadwal', 'Status']}
            >
                {rows.map((order) => (
                    <tr
                        key={order.code}
                        className="h-14 border-t border-slate-200"
                    >
                        <th
                            scope="row"
                            className={`${td} text-left font-semibold whitespace-nowrap text-slate-900`}
                        >
                            #{order.code}
                        </th>
                        <td className={`${td} text-slate-900`}>
                            {order.patient}
                        </td>
                        <td
                            className={`${td} whitespace-nowrap text-slate-900`}
                        >
                            {order.service}
                        </td>
                        <td
                            className={`${td} whitespace-nowrap text-slate-600`}
                        >
                            {formatTanggal(order.date, { year: false })} ·{' '}
                            {formatJam(order.time, { wib: false })}
                        </td>
                        <td className={td}>
                            <VisitStatusBadge status={order.status} />
                        </td>
                    </tr>
                ))}
            </AdminTable>
            {rows.length === 0 && (
                <EmptyState
                    message="Tidak ada pesanan yang cocok"
                    onReset={() => setQuery('')}
                />
            )}
        </section>
    );
}

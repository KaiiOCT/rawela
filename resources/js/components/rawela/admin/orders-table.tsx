import { Ellipsis, Search } from 'lucide-react';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import { formatJam, formatTanggal } from '@/lib/format';
import type { Order } from '@/types/rawela';

const th = 'px-4 py-3 text-left text-[13px] font-semibold text-slate-600';
const td = 'px-4 text-sm';

/** Tabel pesanan: filter/aksi baris belum punya tujuan (tombol inert); tabel scroll horizontal di dalam kartu. */
export default function OrdersTable({ orders }: { orders: Order[] }) {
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
                    <label className="flex h-12 w-full items-center gap-2.5 rounded-md border border-slate-300 bg-white px-4 focus-within:ring-4 focus-within:ring-blue-500/40 sm:w-[280px]">
                        <Search
                            className="size-5 shrink-0 text-slate-500"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            aria-label="Cari kode atau nama pasien"
                            placeholder="Cari kode atau nama pasien"
                            className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
                        />
                    </label>
                    <button
                        type="button"
                        className="inline-flex h-11 items-center justify-center self-start rounded-full px-1 font-semibold text-primary-700 outline-none hover:underline focus-visible:ring-4 focus-visible:ring-blue-500/40"
                    >
                        Lihat semua
                    </button>
                </div>
            </div>
            <div
                role="region"
                aria-label="Tabel pesanan hari ini"
                tabIndex={0}
                className="overflow-x-auto rounded-b-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
            >
                <table className="w-full min-w-[820px] border-collapse">
                    <caption className="sr-only">Pesanan hari ini</caption>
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
                                Status
                            </th>
                            <th scope="col" className={th}>
                                Aksi
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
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
                                    {formatTanggal(order.date).replace(
                                        / \d{4}$/,
                                        '',
                                    )}{' '}
                                    · {formatJam(order.time, { wib: false })}
                                </td>
                                <td className={td}>
                                    <VisitStatusBadge status={order.status} />
                                </td>
                                <td className="px-2">
                                    <button
                                        type="button"
                                        aria-label={`Aksi pesanan ${order.code}`}
                                        className="flex size-11 items-center justify-center rounded-full text-slate-600 outline-none hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40"
                                    >
                                        <Ellipsis
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

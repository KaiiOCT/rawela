import { Head } from '@inertiajs/react';
import { useState } from 'react';
import EmptyState from '@/components/rawela/admin/empty-state';
import FilterTabs from '@/components/rawela/admin/filter-tabs';
import RevenueChart from '@/components/rawela/admin/revenue-chart';
import StatCard from '@/components/rawela/admin/stat-card';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/layouts/admin-layout';
import { countBy, filterTransactions } from '@/lib/admin';
import { formatRupiah, formatTanggal } from '@/lib/format';
import { cn } from '@/lib/utils';
import type {
    AdminPayout,
    AdminStat,
    AdminTransaction,
    ChartBar,
} from '@/types/rawela';

type Filter = AdminTransaction['status'] | 'all';

const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'success', label: 'Berhasil' },
    { value: 'pending', label: 'Menunggu' },
    { value: 'refunded', label: 'Dikembalikan' },
    { value: 'failed', label: 'Gagal' },
];

const txBadge: Record<
    AdminTransaction['status'],
    { label: string; tone: 'success' | 'warning' | 'info' | 'danger' }
> = {
    success: { label: 'Berhasil', tone: 'success' },
    pending: { label: 'Menunggu', tone: 'warning' },
    refunded: { label: 'Dikembalikan', tone: 'info' },
    failed: { label: 'Gagal', tone: 'danger' },
};

const th = 'px-4 py-3 text-left text-[13px] font-semibold text-slate-600';
const td = 'px-4 text-sm';
const juta = (n: number) => `${(n / 1_000_000).toFixed(1).replace('.', ',')}`;
const scroller =
    'overflow-x-auto rounded-b-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40';

export default function AdminKeuangan({
    user,
    stats,
    revenue,
    transactions,
    payouts,
}: {
    user: { name: string; subtitle: string };
    stats: AdminStat[];
    revenue: ChartBar[];
    transactions: AdminTransaction[];
    payouts: AdminPayout[];
}) {
    const [status, setStatus] = useState<Filter>('all');
    const counts = countBy(transactions);
    const rows = filterTransactions(transactions, status);
    const total = revenue.reduce((sum, b) => sum + b.amount, 0);

    return (
        <AdminLayout user={user} title="Keuangan" active="keuangan">
            <Head title="Keuangan" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Keuangan
                </h1>
                <p className="text-[15px] text-slate-600">
                    Ringkasan Desember 2026
                </p>
            </div>

            <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((s) => (
                    <StatCard key={s.label} stat={s} />
                ))}
            </div>

            <RevenueChart
                title="Pendapatan 7 hari terakhir"
                subtitle={`Total ${formatRupiah(total)} · batang dalam juta rupiah`}
                data={revenue}
                unit="juta rupiah"
                format={juta}
            />

            <section
                aria-labelledby="tx-title"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <div className="flex min-w-0 flex-col gap-4 p-5 lg:p-6">
                    <h2
                        id="tx-title"
                        className="font-heading text-lg font-semibold text-slate-900"
                    >
                        Transaksi
                    </h2>
                    <FilterTabs
                        label="Filter status transaksi"
                        options={tabs.map((t) => ({
                            ...t,
                            count: counts[t.value] ?? 0,
                        }))}
                        value={status}
                        onChange={setStatus}
                    />
                </div>
                {rows.length === 0 ? (
                    <EmptyState
                        message="Tidak ada transaksi yang cocok"
                        onReset={() => setStatus('all')}
                    />
                ) : (
                    <div
                        role="region"
                        aria-label="Tabel transaksi"
                        tabIndex={0}
                        className={scroller}
                    >
                        <table className="w-full min-w-[800px] border-collapse">
                            <caption className="sr-only">
                                Daftar transaksi, {rows.length} ditampilkan
                            </caption>
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className={th}>
                                        Tanggal
                                    </th>
                                    <th scope="col" className={th}>
                                        Kode
                                    </th>
                                    <th scope="col" className={th}>
                                        Pasien
                                    </th>
                                    <th scope="col" className={th}>
                                        Metode
                                    </th>
                                    <th scope="col" className={th}>
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className={cn(th, 'text-right')}
                                    >
                                        Jumlah
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((t) => (
                                    <tr
                                        key={t.code}
                                        className="h-14 border-t border-slate-200"
                                    >
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-600`}
                                        >
                                            {formatTanggal(t.date)}
                                        </td>
                                        <th
                                            scope="row"
                                            className={`${td} text-left font-semibold whitespace-nowrap text-slate-900`}
                                        >
                                            #{t.code}
                                        </th>
                                        <td className={`${td} text-slate-900`}>
                                            {t.patient}
                                        </td>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-900`}
                                        >
                                            {t.method}
                                        </td>
                                        <td className={td}>
                                            <Badge
                                                variant={txBadge[t.status].tone}
                                            >
                                                {txBadge[t.status].label}
                                            </Badge>
                                        </td>
                                        <td
                                            className={`${td} text-right font-semibold whitespace-nowrap text-slate-900`}
                                        >
                                            {formatRupiah(t.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <section
                aria-labelledby="payout-title"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <h2
                    id="payout-title"
                    className="p-5 font-heading text-lg font-semibold text-slate-900 lg:p-6"
                >
                    Pembayaran ke tenaga medis
                </h2>
                <div
                    role="region"
                    aria-label="Tabel pembayaran tenaga medis"
                    tabIndex={0}
                    className={scroller}
                >
                    <table className="w-full min-w-[640px] border-collapse">
                        <caption className="sr-only">
                            Pembayaran ke tenaga medis bulan ini
                        </caption>
                        <thead className="bg-slate-50">
                            <tr>
                                <th scope="col" className={th}>
                                    Tenaga medis
                                </th>
                                <th
                                    scope="col"
                                    className={cn(th, 'text-right')}
                                >
                                    Kunjungan
                                </th>
                                <th
                                    scope="col"
                                    className={cn(th, 'text-right')}
                                >
                                    Jumlah
                                </th>
                                <th scope="col" className={th}>
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {payouts.map((p) => (
                                <tr
                                    key={p.nurse}
                                    className="h-14 border-t border-slate-200"
                                >
                                    <th
                                        scope="row"
                                        className={`${td} text-left font-semibold whitespace-nowrap text-slate-900`}
                                    >
                                        {p.nurse}
                                    </th>
                                    <td
                                        className={`${td} text-right text-slate-900`}
                                    >
                                        {p.visits}
                                    </td>
                                    <td
                                        className={`${td} text-right font-semibold whitespace-nowrap text-slate-900`}
                                    >
                                        {formatRupiah(p.amount)}
                                    </td>
                                    <td className={td}>
                                        <Badge
                                            variant={
                                                p.status === 'paid'
                                                    ? 'success'
                                                    : 'info'
                                            }
                                        >
                                            {p.status === 'paid'
                                                ? 'Sudah dibayar'
                                                : 'Terjadwal'}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}

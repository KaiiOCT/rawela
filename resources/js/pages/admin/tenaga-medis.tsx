import { Head } from '@inertiajs/react';
import { CircleAlert, ShieldCheck, UserCheck } from 'lucide-react';
import { useRef, useState } from 'react';
import EmptyState from '@/components/rawela/admin/empty-state';
import FilterTabs from '@/components/rawela/admin/filter-tabs';
import SearchBox from '@/components/rawela/admin/search-box';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin-layout';
import { countBy, filterNurses, strExpiringSoon } from '@/lib/admin';
import { formatRating, formatTanggal } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { AdminNurse } from '@/types/rawela';

type Filter = AdminNurse['status'] | 'all';

const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'active', label: 'Aktif' },
    { value: 'pending', label: 'Menunggu verifikasi' },
    { value: 'inactive', label: 'Tidak aktif' },
];

const statusBadge: Record<
    AdminNurse['status'],
    { label: string; tone: 'success' | 'warning' | 'outline' }
> = {
    active: { label: 'Aktif', tone: 'success' },
    pending: { label: 'Menunggu verifikasi', tone: 'warning' },
    inactive: { label: 'Tidak aktif', tone: 'outline' },
};

const th = 'px-4 py-3 text-left text-[13px] font-semibold text-slate-600';
const td = 'px-4 text-sm';

export default function AdminTenagaMedis({
    user,
    nurses: initial,
}: {
    user: { name: string; subtitle: string };
    nurses: AdminNurse[];
}) {
    const [nurses, setNurses] = useState(initial);
    const [status, setStatus] = useState<Filter>('all');
    const [query, setQuery] = useState('');
    const [announce, setAnnounce] = useState('');
    const heading = useRef<HTMLHeadingElement>(null);
    const counts = countBy(nurses);
    const rows = filterNurses(nurses, status, query);
    const expiring = nurses.filter(
        (n) => n.status !== 'inactive' && strExpiringSoon(n.strExpiry),
    ).length;
    const reset = () => {
        setStatus('all');
        setQuery('');
    };
    const verify = (n: AdminNurse) => {
        setNurses((list) =>
            list.map((x) => (x.id === n.id ? { ...x, status: 'active' } : x)),
        );
        // Tombol hilang setelah verifikasi; pindahkan fokus ke judul daftar agar tidak jatuh ke body.
        heading.current?.focus();
        setAnnounce(`${n.name} telah diverifikasi dan kini aktif.`);
    };

    const cards = [
        {
            label: 'Aktif',
            value: counts.active ?? 0,
            icon: UserCheck,
            box: 'bg-success-bg text-success',
        },
        {
            label: 'Menunggu verifikasi',
            value: counts.pending ?? 0,
            icon: ShieldCheck,
            box: 'bg-warning-bg text-warning',
        },
        {
            label: 'STR habis dalam 30 hari',
            value: expiring,
            icon: CircleAlert,
            box: 'bg-danger-bg text-danger',
        },
    ];

    return (
        <AdminLayout user={user} title="Tenaga medis" active="tenaga-medis">
            <Head title="Tenaga medis" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Tenaga medis
                </h1>
                <p className="text-[15px] text-slate-600">
                    {nurses.length} tenaga medis terdaftar
                </p>
            </div>

            <ul className="grid min-w-0 gap-4 sm:grid-cols-3">
                {cards.map(({ label, value, icon: Icon, box }) => (
                    <li
                        key={label}
                        className="flex min-w-0 items-center gap-4 rounded-lg border border-slate-200 bg-white p-5"
                    >
                        <span
                            className={cn(
                                'flex size-11 shrink-0 items-center justify-center rounded-full',
                                box,
                            )}
                        >
                            <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <div className="flex min-w-0 flex-col">
                            <span className="font-heading text-[28px] leading-tight font-bold text-slate-900">
                                {value}
                            </span>
                            <span className="text-sm text-slate-600">
                                {label}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>

            <section
                aria-label="Daftar tenaga medis"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <div className="flex min-w-0 flex-col gap-4 p-5 lg:p-6">
                    <h2
                        ref={heading}
                        tabIndex={-1}
                        className="font-heading text-lg font-semibold text-slate-900 outline-none"
                    >
                        Daftar tenaga medis
                    </h2>
                    <FilterTabs
                        label="Filter status tenaga medis"
                        options={tabs.map((t) => ({
                            ...t,
                            count: counts[t.value] ?? 0,
                        }))}
                        value={status}
                        onChange={setStatus}
                    />
                    <SearchBox
                        label="Cari nama tenaga medis"
                        value={query}
                        onChange={setQuery}
                    />
                </div>
                <p role="status" aria-live="polite" className="sr-only">
                    {announce}
                </p>

                {rows.length === 0 ? (
                    <EmptyState
                        message="Tidak ada tenaga medis yang cocok"
                        onReset={reset}
                    />
                ) : (
                    <div
                        role="region"
                        aria-label="Tabel tenaga medis"
                        tabIndex={0}
                        className="overflow-x-auto rounded-b-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
                    >
                        <table className="w-full min-w-[960px] border-collapse">
                            <caption className="sr-only">
                                Daftar tenaga medis, {rows.length} ditampilkan
                            </caption>
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className={th}>
                                        Nama
                                    </th>
                                    <th scope="col" className={th}>
                                        STR
                                    </th>
                                    <th scope="col" className={th}>
                                        Area
                                    </th>
                                    <th
                                        scope="col"
                                        className={cn(th, 'text-right')}
                                    >
                                        Rating
                                    </th>
                                    <th
                                        scope="col"
                                        className={cn(th, 'text-right')}
                                    >
                                        Kunjungan bulan ini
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
                                {rows.map((n) => {
                                    const soon = strExpiringSoon(n.strExpiry);
                                    const badge = statusBadge[n.status];

                                    return (
                                        <tr
                                            key={n.id}
                                            className="h-16 border-t border-slate-200"
                                        >
                                            <th
                                                scope="row"
                                                className={`${td} text-left whitespace-nowrap`}
                                            >
                                                <span className="block font-semibold text-slate-900">
                                                    {n.name}
                                                </span>
                                                <span className="block text-[13px] font-normal text-slate-600">
                                                    {n.profession}
                                                </span>
                                            </th>
                                            <td
                                                className={`${td} whitespace-nowrap`}
                                            >
                                                <span className="block text-slate-900">
                                                    {n.str}
                                                </span>
                                                <span
                                                    className={cn(
                                                        'block text-[13px]',
                                                        soon
                                                            ? 'font-semibold text-warning'
                                                            : 'text-slate-600',
                                                    )}
                                                >
                                                    {soon
                                                        ? 'Habis'
                                                        : 'Berlaku sampai'}{' '}
                                                    {formatTanggal(n.strExpiry)}
                                                </span>
                                            </td>
                                            <td
                                                className={`${td} whitespace-nowrap text-slate-900`}
                                            >
                                                {n.area}
                                            </td>
                                            <td
                                                className={`${td} text-right whitespace-nowrap text-slate-900`}
                                            >
                                                {n.rating > 0
                                                    ? formatRating(n.rating)
                                                    : '-'}
                                            </td>
                                            <td
                                                className={`${td} text-right text-slate-900`}
                                            >
                                                {n.visitsThisMonth}
                                            </td>
                                            <td className={td}>
                                                <Badge variant={badge.tone}>
                                                    {badge.label}
                                                </Badge>
                                            </td>
                                            <td className={td}>
                                                {n.status === 'pending' && (
                                                    <Button
                                                        type="button"
                                                        onClick={() =>
                                                            verify(n)
                                                        }
                                                        aria-label={`Verifikasi ${n.name}`}
                                                        className="h-11"
                                                    >
                                                        Verifikasi
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </AdminLayout>
    );
}

import { Head } from '@inertiajs/react';
import { useState } from 'react';
import EmptyState from '@/components/rawela/admin/empty-state';
import SearchBox from '@/components/rawela/admin/search-box';
import AdminLayout from '@/layouts/admin-layout';
import { filterPatients } from '@/lib/admin';
import { formatTanggal } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { AdminPatient } from '@/types/rawela';

const th = 'px-4 py-3 text-left text-[13px] font-semibold text-slate-600';
const td = 'px-4 text-sm';

export default function AdminPasien({
    user,
    patients,
}: {
    user: { name: string; subtitle: string };
    patients: AdminPatient[];
}) {
    const [query, setQuery] = useState('');
    const rows = filterPatients(patients, query);

    return (
        <AdminLayout user={user} title="Pasien" active="pasien">
            <Head title="Pasien" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Pasien
                </h1>
                <p className="text-[15px] text-slate-600">
                    {patients.length} pasien terdaftar
                </p>
            </div>

            <section
                aria-label="Daftar pasien"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <div className="flex min-w-0 flex-col gap-4 p-5 lg:p-6">
                    <SearchBox
                        label="Cari nama, area, atau nomor HP"
                        value={query}
                        onChange={setQuery}
                    />
                </div>

                {rows.length === 0 ? (
                    <EmptyState
                        message="Tidak ada pasien yang cocok"
                        onReset={() => setQuery('')}
                    />
                ) : (
                    <div
                        role="region"
                        aria-label="Tabel pasien"
                        tabIndex={0}
                        className="overflow-x-auto rounded-b-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
                    >
                        <table className="w-full min-w-[960px] border-collapse">
                            <caption className="sr-only">
                                Daftar pasien, {rows.length} ditampilkan
                            </caption>
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className={th}>
                                        Nama
                                    </th>
                                    <th scope="col" className={th}>
                                        Kontak
                                    </th>
                                    <th scope="col" className={th}>
                                        Area
                                    </th>
                                    <th
                                        scope="col"
                                        className={cn(th, 'text-right')}
                                    >
                                        Total kunjungan
                                    </th>
                                    <th scope="col" className={th}>
                                        Kunjungan terakhir
                                    </th>
                                    <th scope="col" className={th}>
                                        Catatan
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((p) => (
                                    <tr
                                        key={p.id}
                                        className="h-14 border-t border-slate-200"
                                    >
                                        <th
                                            scope="row"
                                            className={`${td} text-left whitespace-nowrap`}
                                        >
                                            <span className="block font-semibold text-slate-900">
                                                {p.name}
                                            </span>
                                            <span className="block text-[13px] font-normal text-slate-600">
                                                {p.age} tahun
                                            </span>
                                        </th>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-900`}
                                        >
                                            {p.phone}
                                        </td>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-900`}
                                        >
                                            {p.area}
                                        </td>
                                        <td
                                            className={`${td} text-right text-slate-900`}
                                        >
                                            {p.visits}
                                        </td>
                                        <td
                                            className={`${td} whitespace-nowrap text-slate-600`}
                                        >
                                            {formatTanggal(p.lastVisit)}
                                        </td>
                                        <td className={`${td} text-slate-600`}>
                                            {p.note || '-'}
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

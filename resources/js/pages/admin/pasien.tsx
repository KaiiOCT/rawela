import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AdminTable, { td } from '@/components/rawela/admin/admin-table';
import EmptyState from '@/components/rawela/admin/empty-state';
import SearchBox from '@/components/rawela/admin/search-box';
import AdminLayout from '@/layouts/admin-layout';
import { filterPatients } from '@/lib/admin';
import { formatTanggal } from '@/lib/format';
import type { AdminPatient } from '@/types/rawela';

export default function AdminPasien({
    patients,
}: {
    patients: AdminPatient[];
}) {
    const [query, setQuery] = useState('');
    const rows = filterPatients(patients, query);

    return (
        <AdminLayout
            title="Pasien"
            subtitle={`${patients.length} pasien terdaftar`}
            active="pasien"
        >
            <Head title="Pasien" />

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
                    <AdminTable
                        label="Tabel pasien"
                        caption={`Daftar pasien, ${rows.length} ditampilkan`}
                        columns={[
                            'Nama',
                            'Kontak',
                            'Area',
                            { label: 'Total kunjungan', right: true },
                            'Kunjungan terakhir',
                            'Catatan',
                        ]}
                    >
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
                                    <span className="block text-caption font-normal text-slate-600">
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
                    </AdminTable>
                )}
            </section>
        </AdminLayout>
    );
}

import { Head } from '@inertiajs/react';
import { CalendarX } from 'lucide-react';
import { useState } from 'react';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import AdminLayout from '@/layouts/admin-layout';
import { visitsForDay } from '@/lib/admin';
import { formatJam, formatTanggal } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { AdminDay } from '@/types/rawela';

export default function AdminJadwal({
    user,
    days,
}: {
    user: { name: string; subtitle: string };
    days: AdminDay[];
}) {
    const [selected, setSelected] = useState(
        (days.find((d) => d.today) ?? days[0])?.date,
    );
    const day: AdminDay | undefined =
        days.find((d) => d.date === selected) ?? days[0];
    const visits = visitsForDay(day?.visits ?? []);
    const nurses = new Set(visits.flatMap((v) => (v.nurse ? [v.nurse] : [])))
        .size;

    return (
        <AdminLayout user={user} title="Jadwal" active="jadwal">
            <Head title="Jadwal" />
            <div className="flex flex-col gap-1">
                <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                    Jadwal
                </h1>
                <p className="text-[15px] text-slate-600">
                    {days.length
                        ? `Kunjungan ${formatTanggal(days[0].date)} – ${formatTanggal(days[days.length - 1].date)}`
                        : 'Belum ada jadwal'}
                </p>
            </div>

            <div
                role="group"
                aria-label="Pilih hari"
                className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-0"
            >
                {days.map((d) => {
                    const [weekday, ...rest] = formatTanggal(d.date, {
                        weekday: true,
                    }).split(' ');
                    const on = d.date === selected;

                    return (
                        <button
                            key={d.date}
                            type="button"
                            aria-pressed={on}
                            aria-label={`${formatTanggal(d.date, { weekday: true })}${d.today ? ', hari ini' : ''}, ${d.visits.length} kunjungan`}
                            onClick={() => setSelected(d.date)}
                            className={cn(
                                'flex min-h-[88px] w-[84px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg border px-2 outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 lg:flex-1',
                                on
                                    ? 'border-primary-800 bg-primary-800 text-white'
                                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
                            )}
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'text-[13px]',
                                    on ? 'text-white/80' : 'text-slate-600',
                                )}
                            >
                                {weekday.replace(',', '')}
                            </span>
                            <span
                                aria-hidden="true"
                                className="font-heading text-xl font-bold"
                            >
                                {rest[0]}
                            </span>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'text-xs',
                                    on ? 'text-white/80' : 'text-slate-600',
                                )}
                            >
                                {d.visits.length} kunjungan
                            </span>
                        </button>
                    );
                })}
            </div>

            <section
                aria-labelledby="day-title"
                className="flex min-w-0 flex-col rounded-lg bg-white"
            >
                <div className="flex flex-col gap-1 p-5 lg:p-6">
                    <h2
                        id="day-title"
                        className="font-heading text-lg font-semibold text-slate-900"
                    >
                        {day && formatTanggal(day.date, { weekday: true })}
                        {day?.today && ' · Hari ini'}
                    </h2>
                    <p aria-live="polite" className="text-sm text-slate-600">
                        {visits.length} kunjungan · {nurses} tenaga medis
                        bertugas
                    </p>
                </div>
                {visits.length === 0 ? (
                    <div
                        role="status"
                        className="flex flex-col items-center gap-2 border-t border-slate-200 px-5 py-12 text-center"
                    >
                        <CalendarX
                            className="size-8 text-slate-500"
                            aria-hidden="true"
                        />
                        <p className="font-semibold text-slate-900">
                            Tidak ada kunjungan di hari ini
                        </p>
                    </div>
                ) : (
                    <ul className="flex flex-col">
                        {visits.map((v) => (
                            <li
                                key={`${v.time}-${v.patient}`}
                                className="flex min-w-0 flex-col gap-2 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 lg:px-6"
                            >
                                <p className="w-24 shrink-0 font-heading text-base font-bold text-slate-900">
                                    {formatJam(v.time, { wib: false })}
                                </p>
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <p className="text-sm font-semibold text-slate-900">
                                        {v.patient} · {v.service}
                                    </p>
                                    <p className="text-[13px] text-slate-600">
                                        {v.nurse ?? 'Belum ditugaskan'} ·{' '}
                                        {v.area}
                                    </p>
                                </div>
                                <VisitStatusBadge
                                    status={v.status}
                                    className="self-start"
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AdminLayout>
    );
}

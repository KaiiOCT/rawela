import { ArrowRight, CircleCheck, Hourglass } from 'lucide-react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Badge } from '@/components/ui/badge';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/rawela';

const steps = [
    {
        title: 'Pilih layanan',
        desc: 'Atau ceritakan keluhan, admin kami bantu memilihkan.',
    },
    {
        title: 'Isi data pasien & alamat',
        desc: 'Nama sesuai KTP, kondisi singkat, dan patokan rumah.',
    },
    {
        title: 'Pilih jadwal & tenaga medis',
        desc: 'Lihat profil, STR, dan ulasan sebelum memilih.',
    },
    {
        title: 'Pantau kedatangan',
        desc: 'Lacak perawat di peta. Laporan kunjungan dikirim via WhatsApp.',
    },
];

type DayState = 'today' | 'selected' | 'available' | 'disabled';
const days: { name: string; num: number; state: DayState }[] = [
    { name: 'Sen', num: 21, state: 'today' },
    { name: 'Sel', num: 22, state: 'selected' },
    { name: 'Rab', num: 23, state: 'available' },
    { name: 'Kam', num: 24, state: 'available' },
    { name: 'Jum', num: 25, state: 'disabled' },
    { name: 'Sab', num: 26, state: 'available' },
];
const dayStyle: Record<DayState, string> = {
    today: 'border-[1.5px] border-primary-800 bg-white',
    selected: 'border border-primary-800 bg-primary-800 text-white',
    available: 'border border-slate-200 bg-white',
    disabled: 'border border-slate-200 bg-page text-slate-400',
};

const slots = [
    { time: '07.00', state: 'available' },
    { time: '09.00', state: 'selected' },
    { time: '13.00', state: 'available' },
    { time: '16.00', state: 'full' },
] as const;

export default function HowItWorks({ service }: { service: Service }) {
    return (
        <section
            id="cara-kerja"
            className="scroll-mt-20 bg-white md:scroll-mt-28"
        >
            <Reveal className="mx-auto flex w-full max-w-site items-center gap-20 px-5 py-10 md:px-6 md:py-24">
                <div className="flex w-full flex-col gap-5 md:gap-10 lg:w-[480px] lg:shrink-0">
                    <SectionHeading
                        eyebrow="Cara kerja"
                        title="Pesan dalam 3 menit, perawat tiba ± 2 jam"
                    />
                    <ol className="flex flex-col gap-5 md:gap-6">
                        {steps.map((s, i) => (
                            <li key={s.title} className="flex gap-3.5 md:gap-4">
                                <span
                                    className={cn(
                                        'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-50 font-heading text-body-sm font-bold text-primary-800 md:size-10 md:text-base',
                                        i === 0 &&
                                            'md:bg-primary-800 md:text-white',
                                    )}
                                >
                                    {i + 1}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-base font-semibold text-slate-900 md:text-lg">
                                        {s.title}
                                    </h3>
                                    <p className="text-sm leading-normal text-slate-600 md:text-base">
                                        {s.desc}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Ilustrasi alur booking (statis), seperti "Booking Preview" di desain. */}
                <div
                    aria-hidden="true"
                    className="hidden min-w-0 flex-1 flex-col gap-6 rounded-xl border border-slate-200 bg-page p-8 lg:flex"
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-caption font-medium text-slate-600">
                                Langkah 4 dari 7 · {service.name}
                            </span>
                            <span className="font-heading text-title font-semibold text-slate-900">
                                Pilih jadwal kunjungan
                            </span>
                        </div>
                        <Badge variant="warning">
                            <Hourglass aria-hidden="true" />
                            Slot terbatas hari ini
                        </Badge>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                        Desember 2026
                    </span>
                    <div className="flex gap-3">
                        {days.map((d) => (
                            <div
                                key={d.num}
                                className={cn(
                                    'flex h-[76px] flex-1 flex-col items-center justify-center gap-0.5 rounded-md',
                                    dayStyle[d.state],
                                )}
                            >
                                <span
                                    className={cn(
                                        'text-caption font-medium',
                                        d.state === 'selected'
                                            ? 'text-primary-100'
                                            : d.state === 'disabled'
                                              ? 'text-slate-400'
                                              : 'text-slate-600',
                                    )}
                                >
                                    {d.name}
                                </span>
                                <span className="font-heading text-lg font-bold">
                                    {d.num}
                                </span>
                                {d.state !== 'disabled' && (
                                    <span
                                        className={cn(
                                            'size-1.5 rounded-full',
                                            d.state === 'selected'
                                                ? 'bg-white'
                                                : 'bg-success',
                                        )}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                        Jam kedatangan
                    </span>
                    <div className="flex gap-3">
                        {slots.map((s) => (
                            <div
                                key={s.time}
                                className={cn(
                                    'flex h-12 flex-1 flex-col items-center justify-center rounded-md text-body-sm font-semibold',
                                    s.state === 'available' &&
                                        'border border-slate-300 bg-white text-slate-900',
                                    s.state === 'selected' &&
                                        'bg-primary-800 text-white',
                                    s.state === 'full' &&
                                        'bg-subtle text-slate-400',
                                )}
                            >
                                {s.time}
                                {s.state === 'full' && (
                                    <span className="text-caption leading-none font-medium">
                                        Penuh
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 rounded-md border border-primary-800 bg-white p-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 font-heading text-sm font-bold text-primary-800">
                            BS
                        </span>
                        <div className="flex flex-1 flex-col gap-0.5">
                            <span className="font-semibold text-slate-900">
                                Ners Budi Santoso, S.Kep
                            </span>
                            <span className="text-sm text-slate-600">
                                Perawat luka · 6 tahun · 4,9 (208 ulasan)
                            </span>
                        </div>
                        <CircleCheck
                            className="size-6 text-primary-800"
                            aria-hidden="true"
                        />
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-caption font-medium text-slate-600">
                                Total · Sel, 22 Des · 09.00
                            </span>
                            <span className="font-heading text-title font-bold text-primary-800">
                                {formatRupiah(service.price)}
                            </span>
                        </div>
                        <span className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-800 px-5 font-semibold whitespace-nowrap text-white">
                            Lanjut ke pembayaran
                            <ArrowRight className="size-5" aria-hidden="true" />
                        </span>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

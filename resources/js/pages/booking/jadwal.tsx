import { pembayaran } from '@/routes/booking';
import { home } from '@/routes';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Package, Star } from 'lucide-react';
import { useState } from 'react';
import BookingCard from '@/components/rawela/booking/booking-card';
import OptionCard from '@/components/rawela/booking/option-card';
import RadioDot from '@/components/rawela/booking/radio-dot';
import NurseAvatar from '@/components/rawela/nurse-avatar';
import { Button } from '@/components/ui/button';
import BookingLayout from '@/layouts/booking-layout';
import { ringkasWaktu } from '@/lib/booking';
import { formatJam, formatRating, hariSingkat } from '@/lib/format';
import { cn } from '@/lib/utils';
import type {
    BookingDate,
    BookingSummary,
    Nurse,
    TimeSlot,
} from '@/types/rawela';

// Nama di ringkasan tanpa gelar belakang ("Ners Budi Santoso, S.Kep" -> "Ners Budi Santoso").
const shortName = (name: string) => name.split(',')[0];

export default function Jadwal({
    dates,
    timeSlots,
    nurses,
    summary,
}: {
    dates: BookingDate[];
    timeSlots: TimeSlot[];
    nurses: Nurse[];
    summary: BookingSummary;
}) {
    const [date, setDate] = useState(summary.date);
    const [time, setTime] = useState(summary.time);
    const [nurseId, setNurseId] = useState(
        () => (nurses.find((n) => n.id === summary.nurseId) ?? nurses[0])?.id,
    );
    // Daftar perawat bisa kosong (mis. semua penuh): jatuh ke perawat di ringkasan server.
    const selectedNurse: Nurse | undefined =
        nurses.find((n) => n.id === nurseId) ?? nurses[0];

    const nextHref = pembayaran({
        query: { tanggal: date, jam: time, perawat: selectedNurse?.id },
    }).url;

    const current: BookingSummary = {
        ...summary,
        date,
        time,
        nurse: selectedNurse ? shortName(selectedNurse.name) : summary.nurse,
        address: '', // alamat baru diisi di langkah berikutnya
    };

    const groups = [
        { label: 'Pagi', slots: timeSlots.filter((s) => s.period === 'pagi') },
        {
            label: 'Siang & sore',
            slots: timeSlots.filter((s) => s.period === 'siang'),
        },
    ];

    return (
        <BookingLayout
            step={4}
            summary={current}
            mobileTitle="Pilih jadwal"
            mobileBarCaption={ringkasWaktu(date, time)}
            mobileBar={
                <Button asChild size="lg" className="w-full">
                    <Link href={nextHref}>
                        Lanjut ke pembayaran
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            }
        >
            <Head title="Pilih jadwal" />

            <div className="hidden flex-col gap-1.5 lg:flex">
                <h1 className="font-heading text-heading-lg font-bold text-slate-900">
                    Pilih jadwal kunjungan
                </h1>
                <p className="text-base text-slate-600">
                    {summary.service.name} untuk {summary.subtitle}
                </p>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 lg:hidden">
                <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary-100 text-primary-800"
                >
                    <Package className="size-5" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="text-body-sm font-semibold text-slate-900">
                        {summary.service.name}
                    </p>
                    <p className="text-caption text-slate-600">
                        {summary.subtitleShort}
                    </p>
                </div>
            </div>

            <BookingCard
                title="Tanggal kunjungan"
                description="Desember 2026 · titik hijau berarti masih ada slot"
            >
                <fieldset className="min-w-0">
                    <legend className="sr-only">Tanggal kunjungan</legend>
                    <div className="-mx-1 scrollbar-none flex gap-3 overflow-x-auto px-1 py-1">
                        {dates.map((d) => {
                            const selected = date === d.date;
                            const weekday = hariSingkat(d.date);

                            return (
                                <OptionCard
                                    key={d.date}
                                    name="tanggal"
                                    value={d.date}
                                    checked={selected}
                                    disabled={!d.available}
                                    onChange={setDate}
                                    checkedClassName="border-primary-800 bg-primary-800 text-white"
                                    idleClassName={cn(
                                        'bg-white hover:border-slate-400',
                                        d.today
                                            ? 'border-primary-800'
                                            : 'border-slate-200',
                                    )}
                                    disabledClassName="border-slate-100 bg-white text-slate-400"
                                    className="flex h-[76px] min-w-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-md"
                                >
                                    <span
                                        className={cn(
                                            'text-caption font-medium',
                                            selected
                                                ? 'text-primary-100'
                                                : d.available
                                                  ? 'text-slate-600'
                                                  : 'text-slate-400',
                                        )}
                                    >
                                        {weekday}
                                        {d.today && (
                                            <span className="sr-only">
                                                {' '}
                                                (hari ini)
                                            </span>
                                        )}
                                    </span>
                                    <span
                                        className={cn(
                                            'font-heading text-lg font-bold',
                                            selected
                                                ? 'text-white'
                                                : d.available
                                                  ? 'text-slate-900'
                                                  : 'text-slate-400',
                                        )}
                                    >
                                        {Number(d.date.slice(8))}
                                    </span>
                                    {d.available ? (
                                        <span
                                            aria-hidden="true"
                                            className={cn(
                                                'size-1.5 rounded-full',
                                                selected
                                                    ? 'bg-white'
                                                    : 'bg-success',
                                            )}
                                        />
                                    ) : (
                                        <span className="sr-only">
                                            , tidak tersedia
                                        </span>
                                    )}
                                </OptionCard>
                            );
                        })}
                    </div>
                </fieldset>
            </BookingCard>

            <BookingCard
                title="Jam kedatangan"
                description="Perawat tiba dalam rentang 30 menit dari jam yang dipilih"
            >
                <fieldset className="flex min-w-0 flex-col gap-5">
                    <legend className="sr-only">Jam kedatangan</legend>
                    {groups.map((g) => (
                        <div key={g.label} className="flex flex-col gap-2.5">
                            <p
                                aria-hidden="true"
                                className="text-caption font-semibold text-slate-600"
                            >
                                {g.label}
                            </p>
                            <div
                                role="presentation"
                                className="grid grid-cols-4 gap-2 lg:gap-3"
                            >
                                {g.slots.map((s) => (
                                    <OptionCard
                                        key={s.time}
                                        name="jam"
                                        value={s.time}
                                        checked={time === s.time}
                                        disabled={!s.available}
                                        onChange={setTime}
                                        checkedClassName="border-primary-800 bg-primary-800 text-white"
                                        idleClassName="border-slate-300 bg-white text-slate-900 hover:border-slate-400"
                                        className="flex h-12 min-w-0 flex-col items-center justify-center rounded-md text-body-sm leading-tight font-semibold"
                                    >
                                        <span
                                            className={
                                                !s.available
                                                    ? 'text-slate-400'
                                                    : undefined
                                            }
                                        >
                                            <span className="sr-only">
                                                {g.label},{' '}
                                            </span>
                                            {formatJam(s.time, {
                                                wib: false,
                                            })}
                                        </span>
                                        {!s.available && (
                                            <span className="text-caption font-medium text-slate-400">
                                                Penuh
                                            </span>
                                        )}
                                    </OptionCard>
                                ))}
                            </div>
                        </div>
                    ))}
                </fieldset>
            </BookingCard>

            <BookingCard
                title="Tenaga medis pilihan Anda"
                description={
                    selectedNurse
                        ? `Jadwal di atas mengikuti ketersediaan ${shortName(selectedNurse.name).split(' ').slice(0, 2).join(' ')}. Ganti perawat jika jamnya tidak cocok.`
                        : 'Tenaga medis dipilihkan admin sesuai jadwal Anda.'
                }
            >
                {nurses.length === 0 && (
                    <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-600">
                        Belum ada tenaga medis yang bisa dipilih untuk jadwal
                        ini.
                    </p>
                )}
                <fieldset className="flex min-w-0 flex-col gap-3 lg:gap-4">
                    <legend className="sr-only">Tenaga medis</legend>
                    {nurses.map((n) => {
                        const selected = n.id === nurseId;

                        return (
                            <OptionCard
                                key={n.id}
                                name="tenaga-medis"
                                value={String(n.id)}
                                checked={selected}
                                onChange={(v) => setNurseId(Number(v))}
                                idleClassName="border-slate-300 bg-white hover:border-slate-400"
                                checkedClassName="border-primary-800 bg-primary-50 ring-1 ring-primary-800"
                                className="flex items-center gap-2.5 rounded-md p-3 lg:gap-4 lg:p-4"
                            >
                                <NurseAvatar
                                    nurse={n}
                                    className="size-11 text-base lg:size-[52px]"
                                />
                                <span className="flex min-w-0 flex-1 flex-col gap-1">
                                    <span className="text-body-sm font-semibold text-slate-900 lg:text-base">
                                        {n.name}
                                    </span>
                                    <span className="flex items-center gap-1 text-sm text-slate-600 lg:hidden">
                                        <Star
                                            className="size-3.5 fill-rating text-rating"
                                            aria-hidden="true"
                                        />
                                        <span className="sr-only">Rating</span>
                                        {formatRating(n.rating)} · {n.title}
                                    </span>
                                    <span className="hidden text-sm text-slate-600 lg:block">
                                        {n.title} · {n.experienceYears} tahun ·{' '}
                                        {n.str}
                                    </span>
                                </span>
                                <span className="hidden items-center gap-1.5 text-sm font-semibold text-slate-900 lg:flex">
                                    <Star
                                        className="size-4 fill-rating text-rating"
                                        aria-hidden="true"
                                    />
                                    <span className="sr-only">Rating</span>
                                    {formatRating(n.rating)} ({n.reviews})
                                </span>
                                <RadioDot selected={selected} />
                            </OptionCard>
                        );
                    })}
                </fieldset>
            </BookingCard>

            <div className="hidden items-center justify-between pt-2 lg:flex">
                <Button asChild variant="outline" size="lg">
                    <Link href={home().url}>Kembali</Link>
                </Button>
                <Button asChild size="lg">
                    <Link href={nextHref}>
                        Lanjut ke pembayaran
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>
        </BookingLayout>
    );
}

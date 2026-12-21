import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    HeartPulse,
    ShieldCheck,
    Star,
    Stethoscope,
} from 'lucide-react';
import Reveal from '@/components/rawela/reveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// `short` = label versi frame mobile.
const proofs = [
    {
        value: '± 2 jam',
        label: 'rata-rata perawat tiba',
        short: 'perawat tiba',
    },
    {
        value: '1.200+',
        label: 'perawat & dokter ber-STR',
        short: 'tenaga ber-STR',
    },
    { value: '4,9/5', label: 'dari 12.400 ulasan', short: '12.400 ulasan' },
];

export default function Hero() {
    return (
        <section className="bg-white md:bg-transparent">
            {/* Grid 4 baris di desktop: copy + bukti di kolom kiri, terpusat vertikal terhadap foto. */}
            <Reveal className="mx-auto grid w-full max-w-[1248px] gap-5 px-5 pt-7 pb-9 md:px-6 md:pt-14 md:pb-24 lg:grid-cols-[540px_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-7">
                <div className="flex flex-col gap-5 md:gap-7 lg:row-start-2">
                    <span className="inline-flex items-center gap-2 self-start rounded-full bg-success-bg px-3.5 py-1.5 text-[13px] font-semibold text-success">
                        <ShieldCheck className="size-4" />
                        Klinik homecare berizin Dinkes DKI
                    </span>
                    <h1 className="font-heading text-[32px] leading-[1.2] font-bold text-slate-900 md:text-[52px] md:leading-[1.12] md:tracking-[-1px]">
                        Perawat dan dokter datang ke rumah, hari ini juga.
                    </h1>
                    <p className="leading-[1.55] text-slate-600 md:text-lg">
                        Perawatan luka, infus, fisioterapi, sampai cek lab
                        dikerjakan tenaga medis ber-STR. Harga tertera sebelum
                        Anda pesan, tanpa biaya transport di Jabodetabek.
                    </p>
                    <div className="flex flex-col gap-3 md:flex-row">
                        <Button asChild size="lg">
                            <Link href={jadwal().url}>
                                Pesan kunjungan
                                <ArrowRight />
                            </Link>
                        </Button>
                        {/* Belum ada nomor WhatsApp di desain: tampil sebagai label tombol, sama seperti footer. */}
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                        >
                            <span>Chat WhatsApp</span>
                        </Button>
                    </div>
                </div>

                <div
                    aria-hidden="true"
                    className="relative flex h-60 items-center justify-center overflow-hidden rounded-xl bg-primary-100 md:h-[600px] lg:col-start-2 lg:row-span-4 lg:row-start-1"
                >
                    <HeartPulse className="size-20 text-primary-200 md:size-32" />
                    <span className="absolute top-7 right-6 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/10 md:flex">
                        <Star className="size-4 fill-rating text-rating" />
                        4,9 · 12.400 ulasan
                    </span>
                    <div className="absolute bottom-3 left-3 flex flex-col gap-3 rounded-lg bg-white px-3.5 py-2.5 shadow-lg shadow-slate-900/15 md:bottom-[38px] md:left-7 md:w-[340px] md:p-5 md:shadow-xl md:shadow-slate-900/10">
                        <Badge className="hidden md:inline-flex">
                            <Stethoscope />
                            Sedang berlangsung
                        </Badge>
                        <div className="flex items-center gap-2.5 md:gap-3">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-100 font-heading text-[13px] font-bold text-primary-800 md:size-11 md:bg-primary-50 md:text-sm">
                                SA
                            </span>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-semibold text-slate-900 md:text-base">
                                    Ners Siti Aminah
                                </span>
                                <span className="text-[13px] text-slate-600 md:text-sm">
                                    Cek tanda vital · mulai 09.05
                                </span>
                            </div>
                        </div>
                        <div className="hidden h-1.5 overflow-hidden rounded-full bg-subtle md:block">
                            <div className="h-full w-2/3 rounded-full bg-primary-800" />
                        </div>
                    </div>
                </div>

                <dl className="flex justify-between gap-4 border-t border-slate-200 pt-4 md:justify-start md:gap-8 md:pt-6 lg:row-start-3">
                    {proofs.map((p) => (
                        <div
                            key={p.value}
                            className="flex flex-col-reverse gap-0.5"
                        >
                            <dt className="text-[13px] text-slate-600 md:text-sm">
                                <span className="md:hidden">{p.short}</span>
                                <span className="hidden md:inline">
                                    {p.label}
                                </span>
                            </dt>
                            <dd className="font-heading text-xl font-bold text-slate-900 md:text-[26px]">
                                {p.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Reveal>
        </section>
    );
}

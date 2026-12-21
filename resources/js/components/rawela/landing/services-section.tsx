import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    Activity,
    ArrowRight,
    Bandage,
    Droplets,
    HeartHandshake,
    Package,
    Stethoscope,
    Syringe,
    TestTube,
    Timer,
} from 'lucide-react';
import { useState } from 'react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/rawela';

const icons: Record<string, LucideIcon> = {
    bandage: Bandage,
    droplets: Droplets,
    syringe: Syringe,
    activity: Activity,
    stethoscope: Stethoscope,
    'test-tube': TestTube,
    'heart-handshake': HeartHandshake,
};

const categories = ['Semua', 'Perawatan', 'Dokter', 'Terapi', 'Lab'] as const;
type Category = (typeof categories)[number];

// Isi meta kartu dari frame "Layanan Section"; kuncinya juga memilih 6 layanan yang tampil di sini.
const cards: Record<
    string,
    { duration: string; note: string; category: Category }
> = {
    'perawatan-luka': {
        duration: '45–60 menit',
        note: 'Alat steril',
        category: 'Perawatan',
    },
    'infus-vitamin': {
        duration: '90–120 menit',
        note: 'Resep dokter',
        category: 'Perawatan',
    },
    fisioterapi: {
        duration: '60 menit',
        note: 'Program 4 sesi',
        category: 'Terapi',
    },
    'home-visit-dokter': {
        duration: '30–45 menit',
        note: 'Resep digital',
        category: 'Dokter',
    },
    'cek-lab': {
        duration: '15–20 menit',
        note: 'Hasil 1 hari',
        category: 'Lab',
    },
    'perawat-lansia': {
        duration: '8 atau 12 jam',
        note: 'Laporan harian',
        category: 'Perawatan',
    },
};

const MOBILE_LIMIT = 3;

export default function ServicesSection({ services }: { services: Service[] }) {
    const [category, setCategory] = useState<Category>('Semua');
    const [expanded, setExpanded] = useState(false);
    const all = services.filter((s) => s.slug in cards);
    const shown = all.filter(
        (s) => category === 'Semua' || cards[s.slug].category === category,
    );
    const collapsed = !expanded && shown.length > MOBILE_LIMIT;

    return (
        <section id="layanan" className="scroll-mt-20 md:scroll-mt-28">
            <Reveal className="mx-auto flex w-full max-w-[1248px] flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <div className="flex items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Layanan"
                        title="Pilih perawatan, kami yang datang"
                        description="Semua harga sudah termasuk alat medis dasar dan transport di Jabodetabek. Obat resep dibayar terpisah sesuai struk apotek."
                        className="max-w-[640px]"
                    />
                    <Button
                        asChild
                        variant="ghost"
                        className="hidden shrink-0 px-1 text-primary-700 md:inline-flex"
                    >
                        <a href="#harga">
                            Lihat semua layanan
                            <ArrowRight />
                        </a>
                    </Button>
                </div>

                <div
                    className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 md:hidden"
                    role="group"
                    aria-label="Kategori layanan"
                >
                    {categories.map((c) => (
                        <button
                            key={c}
                            type="button"
                            aria-pressed={category === c}
                            onClick={() => setCategory(c)}
                            className={cn(
                                'shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ease-out',
                                category === c
                                    ? 'border-primary-800 bg-primary-800 text-white'
                                    : 'border-slate-300 bg-white text-slate-900',
                            )}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                <ul className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
                    {shown.map((s, i) => (
                        <li
                            key={s.slug}
                            className={cn(
                                collapsed &&
                                    i >= MOBILE_LIMIT &&
                                    'max-md:hidden',
                            )}
                        >
                            <ServiceCard service={s} />
                        </li>
                    ))}
                </ul>

                {collapsed && (
                    <Button
                        size="lg"
                        variant="outline"
                        onClick={() => setExpanded(true)}
                        className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50 md:hidden"
                    >
                        Lihat semua {all.length} layanan
                    </Button>
                )}
            </Reveal>
        </section>
    );
}

function ServiceCard({ service }: { service: Service }) {
    const Icon = icons[service.icon] ?? Stethoscope;
    const meta = cards[service.slug];

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/10 motion-reduce:hover:translate-y-0">
            <div
                aria-hidden="true"
                className="flex aspect-[8/5] items-center justify-center bg-primary-50"
            >
                <Icon className="size-14 text-primary-200" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-heading text-lg leading-[1.45] font-semibold text-slate-900">
                    {service.name}
                </h3>
                <p className="text-sm leading-[1.43] text-slate-600">
                    {service.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                        <Timer className="size-4" />
                        {meta.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Package className="size-4" />
                        {meta.note}
                    </span>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
                    <div className="flex flex-col">
                        <span className="text-[13px] text-slate-600">
                            Mulai dari
                        </span>
                        <span className="font-heading text-xl font-bold text-primary-800">
                            {formatRupiah(service.price)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Halaman detail layanan belum ada: tampil sebagai label tombol. */}
                        <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                        >
                            <span>Detail</span>
                        </Button>
                        <Button asChild size="sm">
                            <Link
                                href={jadwal().url}
                                aria-label={`Pesan ${service.name}`}
                            >
                                Pesan
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </article>
    );
}

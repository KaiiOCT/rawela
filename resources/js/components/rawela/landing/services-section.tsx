import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import { ArrowRight, Package, Timer } from 'lucide-react';
import { useState } from 'react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/rawela';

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
            <Reveal className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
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
                            <ArrowRight aria-hidden="true" />
                        </a>
                    </Button>
                </div>

                <div
                    className="-mx-5 scrollbar-none flex gap-2 overflow-x-auto px-5 md:hidden"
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
                                'h-11 shrink-0 rounded-full border px-4 text-sm font-semibold focus-ring transition-colors duration-200 ease-out outline-none',
                                category === c
                                    ? 'border-primary-800 bg-primary-800 text-white'
                                    : 'border-slate-300 bg-white text-slate-900',
                            )}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {shown.length === 0 && (
                    <p className="rounded-lg bg-white p-6 text-slate-600">
                        Belum ada layanan di kategori ini.
                    </p>
                )}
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
    const meta = cards[service.slug];

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/10 motion-reduce:hover:translate-y-0">
            <img
                src={service.image}
                alt=""
                width={720}
                height={393}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
            />
            <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-heading text-lg leading-[1.45] font-semibold text-slate-900">
                    {service.name}
                </h3>
                <p className="text-sm leading-[1.43] text-slate-600">
                    {service.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                        <Timer className="size-4" aria-hidden="true" />
                        {meta.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Package className="size-4" aria-hidden="true" />
                        {meta.note}
                    </span>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
                    <div className="flex flex-col">
                        <span className="text-caption text-slate-600">
                            Mulai dari
                        </span>
                        <span className="font-heading text-xl font-bold text-primary-800">
                            {formatRupiah(service.price)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button asChild size="sm" className="max-md:h-11">
                            <Link
                                href={jadwal().url}
                                aria-label={`Pesan ${service.name}`}
                            >
                                Pesan
                                <ArrowRight
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </article>
    );
}

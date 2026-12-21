import {
    ArrowRight,
    Briefcase,
    CalendarCheck,
    MapPin,
    Star,
} from 'lucide-react';
import { useState } from 'react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { formatRating } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Nurse } from '@/types/rawela';

export default function NursesSection({ nurses }: { nurses: Nurse[] }) {
    const [active, setActive] = useState(0);
    const getInitials = useInitials();

    return (
        <section id="tenaga-medis" className="scroll-mt-20 md:scroll-mt-28">
            <Reveal className="mx-auto flex w-full max-w-[1248px] flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <div className="flex items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Tenaga medis"
                        title="Kenali siapa yang datang ke rumah Anda"
                        description="Setiap profil menampilkan STR, pengalaman, dan ulasan pasien sebelumnya."
                        className="max-w-[640px]"
                    />
                    {/* Halaman daftar tenaga medis belum ada: tampil sebagai label tombol. */}
                    <Button
                        asChild
                        variant="ghost"
                        className="hidden shrink-0 px-1 text-primary-700 md:inline-flex"
                    >
                        <span>
                            Lihat semua tenaga medis
                            <ArrowRight />
                        </span>
                    </Button>
                </div>

                {/* < md: carousel geser dengan snap; ≥ md: grid. */}
                <div
                    role="region"
                    aria-label="Daftar tenaga medis"
                    tabIndex={0}
                    onScroll={(e) => {
                        const el = e.currentTarget;
                        setActive(
                            Math.round(
                                el.scrollLeft /
                                    (el.scrollWidth / nurses.length),
                            ),
                        );
                    }}
                    className="-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto rounded-lg px-5 pb-1 outline-none focus-visible:ring-2 focus-visible:ring-primary-800/40 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
                >
                    {nurses.map((n) => (
                        <div
                            key={n.id}
                            className="w-[315px] shrink-0 snap-start md:w-auto"
                        >
                            <article className="flex h-full flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/10 motion-reduce:hover:translate-y-0">
                                <div className="flex items-center gap-3.5">
                                    <span
                                        aria-hidden="true"
                                        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-50 font-heading text-base font-bold text-primary-800"
                                    >
                                        {/* Gelar depan/belakang tidak dihitung sebagai inisial. */}
                                        {getInitials(
                                            n.name
                                                .split(',')[0]
                                                .replace(/^(dr\.|Ners)\s+/, ''),
                                        )}
                                    </span>
                                    <div className="flex min-w-0 flex-col gap-0.5">
                                        <h3 className="font-semibold text-slate-900">
                                            {n.name}
                                        </h3>
                                        <span className="text-sm text-slate-600">
                                            {n.title} ·{' '}
                                            {/* Frame mobile menyingkat nomor STR. */}
                                            <span className="md:hidden">
                                                ber-STR
                                            </span>
                                            <span className="hidden md:inline">
                                                {n.str}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 text-sm">
                                    <span
                                        className="flex gap-0.5"
                                        aria-hidden="true"
                                    >
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star
                                                key={i}
                                                className="size-4 fill-rating text-rating"
                                            />
                                        ))}
                                    </span>
                                    <span className="font-semibold text-slate-900">
                                        {formatRating(n.rating)}
                                    </span>
                                    <span className="text-slate-600">
                                        ({n.reviews} ulasan)
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                                    <span className="flex items-center gap-1.5">
                                        <Briefcase className="size-4" />
                                        {n.experienceYears} tahun pengalaman
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin className="size-4" />
                                        {n.area}
                                    </span>
                                </div>
                                <span className="inline-flex h-8 items-center gap-1.5 self-start rounded-full bg-success-bg px-3 text-[13px] font-semibold text-success">
                                    <CalendarCheck className="size-4" />
                                    {n.availability}
                                </span>
                                {/* Halaman profil belum ada: tampil sebagai label tombol. */}
                                <Button
                                    asChild
                                    variant="outline"
                                    className="mt-auto w-full border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                                >
                                    <span>Lihat profil</span>
                                </Button>
                            </article>
                        </div>
                    ))}
                </div>

                <div
                    className="flex justify-center gap-1.5 md:hidden"
                    aria-hidden="true"
                >
                    {nurses.map((n, i) => (
                        <span
                            key={n.id}
                            className={cn(
                                'h-2 rounded-full transition-[width,background-color] duration-200 ease-out',
                                i === active
                                    ? 'w-5 bg-primary-800'
                                    : 'w-2 bg-slate-300',
                            )}
                        />
                    ))}
                </div>
            </Reveal>
        </section>
    );
}

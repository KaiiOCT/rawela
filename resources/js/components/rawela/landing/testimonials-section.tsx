import { ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { formatRating } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/types/rawela';

export default function TestimonialsSection({
    testimonials,
}: {
    testimonials: Testimonial[];
}) {
    const [active, setActive] = useState(0);
    const getInitials = useInitials();

    return (
        <section>
            <Reveal className="mx-auto flex w-full max-w-[1248px] flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <div className="flex items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Kata keluarga pasien"
                        title="4,9 dari 12.400 ulasan terverifikasi"
                        className="max-w-[640px]"
                    />
                    {/* Halaman ulasan belum ada: tampil sebagai label tombol. */}
                    <Button
                        asChild
                        variant="ghost"
                        className="hidden shrink-0 px-1 text-primary-700 md:inline-flex"
                    >
                        <span>
                            Baca semua ulasan
                            <ArrowRight />
                        </span>
                    </Button>
                </div>

                {/* < md: carousel satu kartu per layar; ≥ md: grid. */}
                <div
                    role="region"
                    aria-label="Ulasan pasien"
                    tabIndex={0}
                    onScroll={(e) => {
                        const el = e.currentTarget;
                        setActive(
                            Math.round(
                                el.scrollLeft /
                                    (el.scrollWidth / testimonials.length),
                            ),
                        );
                    }}
                    className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary-800/40 md:grid md:grid-cols-2 md:items-start md:gap-6 md:overflow-visible lg:grid-cols-3"
                >
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className="w-full shrink-0 snap-center"
                        >
                            <figure className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6">
                                <div className="flex items-center gap-2">
                                    <span
                                        className="flex gap-0.5"
                                        aria-hidden="true"
                                    >
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star
                                                key={i}
                                                className="size-[18px] fill-rating text-rating"
                                            />
                                        ))}
                                    </span>
                                    <span className="text-sm font-semibold text-slate-900">
                                        {formatRating(t.rating)}
                                    </span>
                                </div>
                                <blockquote className="leading-[1.625] text-slate-900">
                                    “{t.quote}”
                                </blockquote>
                                <figcaption className="flex items-center gap-3">
                                    <span
                                        aria-hidden="true"
                                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-800"
                                    >
                                        {getInitials(t.name)}
                                    </span>
                                    <span className="flex flex-col">
                                        <span className="text-sm font-semibold text-slate-900">
                                            {t.name}
                                        </span>
                                        <span className="text-[13px] text-slate-600">
                                            {t.service} · {t.city}
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        </div>
                    ))}
                </div>

                <div
                    className="flex justify-center gap-1.5 md:hidden"
                    aria-hidden="true"
                >
                    {testimonials.map((t, i) => (
                        <span
                            key={t.name}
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

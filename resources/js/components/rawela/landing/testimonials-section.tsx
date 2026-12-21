import CarouselDots from '@/components/rawela/landing/carousel-dots';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import Stars from '@/components/rawela/stars';
import { useCarouselIndex } from '@/hooks/use-carousel-index';
import { useInitials } from '@/hooks/use-initials';
import { formatRating } from '@/lib/format';
import type { Testimonial } from '@/types/rawela';

export default function TestimonialsSection({
    testimonials,
}: {
    testimonials: Testimonial[];
}) {
    const { active, onScroll } = useCarouselIndex(testimonials.length);
    const getInitials = useInitials();

    return (
        <section>
            <Reveal className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <div className="flex items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Kata keluarga pasien"
                        title="4,9 dari 12.400 ulasan terverifikasi"
                        className="max-w-[640px]"
                    />
                </div>

                {/* < md: carousel satu kartu per layar; ≥ md: grid. */}
                <div
                    role="region"
                    aria-label="Ulasan pasien"
                    tabIndex={0}
                    onScroll={onScroll}
                    className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-lg focus-ring outline-none md:grid md:grid-cols-2 md:items-start md:gap-6 md:overflow-visible lg:grid-cols-3"
                >
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className="w-full shrink-0 snap-center"
                        >
                            <figure className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6">
                                <div className="flex items-center gap-2">
                                    <Stars
                                        rating={t.rating}
                                        className="size-[18px]"
                                    />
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
                                        <span className="text-caption text-slate-600">
                                            {t.service} · {t.city}
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        </div>
                    ))}
                </div>

                <CarouselDots count={testimonials.length} active={active} />
            </Reveal>
        </section>
    );
}

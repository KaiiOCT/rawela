import { Briefcase, CalendarCheck, MapPin } from 'lucide-react';
import NurseAvatar from '@/components/rawela/nurse-avatar';
import CarouselDots from '@/components/rawela/landing/carousel-dots';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import Stars from '@/components/rawela/stars';
import { useCarouselIndex } from '@/hooks/use-carousel-index';
import { formatRating } from '@/lib/format';
import type { Nurse } from '@/types/rawela';

export default function NursesSection({ nurses }: { nurses: Nurse[] }) {
    const { active, onScroll } = useCarouselIndex(nurses.length);

    return (
        <section id="tenaga-medis" className="scroll-mt-20 md:scroll-mt-28">
            <Reveal className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <div className="flex items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Tenaga medis"
                        title="Kenali siapa yang datang ke rumah Anda"
                        description="Setiap profil menampilkan STR, pengalaman, dan ulasan pasien sebelumnya."
                        className="max-w-[640px]"
                    />
                </div>

                {/* < md: carousel geser dengan snap; ≥ md: grid. */}
                <div
                    role="region"
                    aria-label="Daftar tenaga medis"
                    tabIndex={0}
                    onScroll={onScroll}
                    className="-mx-5 scrollbar-none flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto rounded-lg px-5 pb-1 focus-ring outline-none md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
                >
                    {nurses.map((n) => (
                        <div
                            key={n.id}
                            className="w-[315px] shrink-0 snap-start md:w-auto"
                        >
                            <article className="flex h-full flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/10 motion-reduce:hover:translate-y-0">
                                <div className="flex items-center gap-3.5">
                                    <NurseAvatar
                                        nurse={n}
                                        className="size-14 text-base"
                                    />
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
                                    <Stars rating={n.rating} />
                                    <span className="font-semibold text-slate-900">
                                        {formatRating(n.rating)}
                                    </span>
                                    <span className="text-slate-600">
                                        ({n.reviews} ulasan)
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                                    <span className="flex items-center gap-1.5">
                                        <Briefcase
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        {n.experienceYears} tahun pengalaman
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        {n.area}
                                    </span>
                                </div>
                                <span className="inline-flex h-8 items-center gap-1.5 self-start rounded-full bg-success-bg px-3 text-caption font-semibold text-success">
                                    <CalendarCheck
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                    {n.availability}
                                </span>
                            </article>
                        </div>
                    ))}
                </div>

                <CarouselDots count={nurses.length} active={active} />
            </Reveal>
        </section>
    );
}

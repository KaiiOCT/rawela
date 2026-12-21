import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import { ArrowRight, Phone } from 'lucide-react';
import Reveal from '@/components/rawela/reveal';
import { Button } from '@/components/ui/button';

export default function CtaSection() {
    return (
        <section>
            <Reveal className="mx-auto w-full max-w-[1248px] px-5 py-10 md:px-6 md:py-24">
                <div className="flex flex-col gap-4 rounded-xl bg-primary-800 p-7 md:px-16 md:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                    <div className="flex max-w-[620px] flex-col gap-3">
                        <h2 className="font-heading text-2xl leading-[1.25] font-bold text-white md:text-4xl">
                            Butuh perawat hari ini?
                        </h2>
                        <p className="text-[15px] leading-normal text-primary-100 md:text-[17px] md:leading-[1.55]">
                            Pesan sebelum pukul 18.00, tenaga medis tiba di hari
                            yang sama. Layanan setiap hari 07.00–21.00 di
                            Jabodetabek.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 lg:items-end">
                        <Button asChild size="lg" variant="inverse">
                            <Link href={jadwal().url}>
                                Pesan kunjungan
                                <ArrowRight />
                            </Link>
                        </Button>
                        <a
                            href="tel:+6281122334455"
                            className="hidden items-center gap-2 text-[15px] font-medium text-primary-100 transition-colors duration-200 hover:text-white md:flex"
                        >
                            <Phone className="size-[18px]" />
                            atau telepon 0811-2233-4455
                        </a>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

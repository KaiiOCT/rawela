import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import { ArrowRight, CircleCheck, ReceiptText, Sparkles } from 'lucide-react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import type { Service } from '@/types/rawela';

const packageFeatures = [
    'Perawatan luka & cek tanda vital',
    'Laporan kondisi via WhatsApp',
    `Hemat ${formatRupiah(100000)} dari harga satuan`,
];

export default function PricingSection({ services }: { services: Service[] }) {
    return (
        <section id="harga" className="scroll-mt-20 bg-white md:scroll-mt-28">
            <Reveal className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 py-10 md:gap-10 md:px-6 md:py-24">
                <SectionHeading
                    eyebrow="Paket & harga"
                    title="Harga jelas sebelum Anda pesan"
                    description="Sudah termasuk transport Jabodetabek dan alat medis dasar. Tidak ada biaya tambahan di tempat."
                    className="max-w-[640px]"
                />
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
                    <div className="flex flex-col gap-4 lg:order-last lg:w-[420px] lg:shrink-0">
                        <div className="flex flex-col gap-6 rounded-xl bg-primary-800 p-8 text-white">
                            {/* Badge sebaris dengan overline agar judul tetap satu baris, seperti di frame. */}
                            <div className="flex flex-col gap-1.5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold tracking-[0.96px] text-primary-200 uppercase">
                                        Paket pemulihan
                                    </span>
                                    <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 text-caption font-semibold text-primary-800">
                                        <Sparkles
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        Paling populer
                                    </span>
                                </div>
                                <h3 className="font-heading text-title leading-[1.36] font-bold">
                                    4x kunjungan perawat
                                </h3>
                            </div>
                            <div className="flex items-end gap-2">
                                <span className="font-heading text-display-sm leading-[1.2] font-bold tracking-[-0.8px]">
                                    {formatRupiah(640000)}
                                </span>
                                <span className="pb-1.5 text-sm text-primary-200">
                                    / 2 minggu
                                </span>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {packageFeatures.map((f) => (
                                    <li
                                        key={f}
                                        className="flex items-center gap-2.5 leading-normal"
                                    >
                                        <CircleCheck
                                            className="size-5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <Button
                                asChild
                                size="lg"
                                variant="inverse"
                                className="w-full"
                            >
                                <Link href={jadwal().url}>
                                    Pilih paket
                                    <ArrowRight aria-hidden="true" />
                                </Link>
                            </Button>
                        </div>
                        <p className="hidden gap-3 rounded-lg border border-slate-200 bg-page p-5 text-sm leading-normal text-slate-600 md:flex">
                            <ReceiptText
                                className="size-[22px] shrink-0 text-primary-800"
                                aria-hidden="true"
                            />
                            Bisa klaim asuransi swasta. Kami kirim kuitansi dan
                            laporan medis untuk reimbursement.
                        </p>
                    </div>

                    <ul className="flex flex-1 flex-col rounded-xl border border-slate-200 bg-page px-8 py-2">
                        {services.map((s) => (
                            <li
                                key={s.slug}
                                className="flex items-center justify-between gap-3 border-b border-slate-200 py-[18px] last:border-b-0"
                            >
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-semibold text-slate-900">
                                        {s.name}
                                    </span>
                                    <span className="text-sm text-slate-600">
                                        {s.duration}
                                    </span>
                                </div>
                                <span className="shrink-0 font-heading text-lg font-bold text-slate-900 md:text-xl">
                                    {formatRupiah(s.price)}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>
        </section>
    );
}

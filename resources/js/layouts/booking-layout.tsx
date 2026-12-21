import { Link } from '@inertiajs/react';
import { ArrowLeft, Headset } from 'lucide-react';
import type { ReactNode } from 'react';
import AppLogo from '@/components/app-logo';
import BookingStepper, {
    bookingSteps,
} from '@/components/rawela/booking/booking-stepper';
import SummaryCard from '@/components/rawela/booking/summary-card';
import { Button } from '@/components/ui/button';
import { sumFees } from '@/lib/booking';
import { formatRupiah } from '@/lib/format';
import type { BookingSummary } from '@/types/rawela';

/**
 * Kerangka booking. Frame pen memakai 7 langkah (Pilih layanan … Pembayaran); `step` = nomor 1–7.
 * `discount` (angka negatif) tampil sebagai baris promo dan mengurangi total.
 * `mobileBar` = isi bar bawah mobile (di atas ringkasan waktu + total), biasanya tombol lanjut.
 */
export default function BookingLayout({
    step,
    summary,
    discount,
    mobileTitle,
    mobileBackHref = '/',
    mobileBarCaption,
    mobileBar,
    children,
}: {
    step: number;
    summary: BookingSummary;
    discount?: number;
    mobileTitle: string;
    mobileBackHref?: string;
    mobileBarCaption: string;
    mobileBar: ReactNode;
    children: ReactNode;
}) {
    const total = sumFees(
        discount
            ? [...summary.fees, { label: 'Promo', amount: discount }]
            : summary.fees,
    );

    return (
        <div className="min-h-screen bg-slate-50 pb-40 lg:pb-0">
            {/* Desktop: top bar + stepper */}
            <header className="hidden border-b border-slate-200 bg-white lg:block">
                <div className="mx-auto flex max-w-[1440px] items-center justify-between px-12 py-[18px] xl:px-[120px]">
                    <Link
                        href="/"
                        className="flex items-center gap-1"
                        aria-label="Rawela, ke beranda"
                    >
                        <AppLogo />
                    </Link>
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2 text-sm text-slate-600">
                            <Headset
                                className="size-[18px]"
                                aria-hidden="true"
                            />
                            Butuh bantuan? 0811-2233-4455
                        </span>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/">Simpan &amp; keluar</Link>
                        </Button>
                    </div>
                </div>
            </header>
            <div className="hidden border-b border-slate-200 bg-white lg:block">
                <div className="mx-auto max-w-[1440px] px-12 py-6 xl:px-[120px]">
                    <BookingStepper step={step} />
                </div>
            </div>

            {/* Mobile: top row + progress */}
            <header className="sticky top-0 z-30 bg-white lg:hidden">
                <div className="flex h-14 items-center gap-1 px-2">
                    <Link
                        href={mobileBackHref}
                        aria-label="Kembali"
                        className="flex size-11 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none"
                    >
                        <ArrowLeft className="size-[22px]" aria-hidden="true" />
                    </Link>
                    <p className="flex-1 font-heading text-[17px] font-semibold text-slate-900">
                        {mobileTitle}
                    </p>
                    <p className="pr-2 text-[13px] font-medium text-slate-600">
                        Langkah {step} / {bookingSteps.length}
                    </p>
                </div>
                <div
                    role="progressbar"
                    aria-label="Kemajuan pemesanan"
                    aria-valuemin={1}
                    aria-valuemax={bookingSteps.length}
                    aria-valuenow={step}
                    className="h-1 bg-slate-100"
                >
                    <div
                        className="h-full bg-primary-800 transition-[width] duration-300 ease-out"
                        style={{
                            width: `${(step / bookingSteps.length) * 100}%`,
                        }}
                    />
                </div>
            </header>

            <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pt-4 pb-6 lg:flex-row lg:gap-8 lg:px-12 lg:pt-10 lg:pb-24 xl:px-[120px]">
                <main className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-6">
                    {children}
                </main>
                <aside
                    aria-label="Ringkasan pesanan"
                    className="hidden w-[400px] shrink-0 lg:block"
                >
                    <div className="sticky top-6">
                        <SummaryCard summary={summary} discount={discount} />
                    </div>
                </aside>
            </div>

            {/* Mobile: bar bawah (ringkasan ringkas + aksi) */}
            <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col gap-3 border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg lg:hidden">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-700">
                        {mobileBarCaption}
                    </span>
                    <span className="font-heading text-lg font-bold text-primary-800">
                        {formatRupiah(total)}
                    </span>
                </div>
                {mobileBar}
            </div>
        </div>
    );
}

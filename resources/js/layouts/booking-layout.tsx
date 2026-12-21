import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import BookingStepper, {
    bookingSteps,
} from '@/components/rawela/booking/booking-stepper';
import HelpTopBar from '@/components/rawela/booking/help-top-bar';
import SummaryCard from '@/components/rawela/booking/summary-card';
import SkipLink from '@/components/rawela/skip-link';
import { feesWithDiscount, sumFees } from '@/lib/booking';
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
    mobileBackHref = home().url,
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
    const total = sumFees(feesWithDiscount(summary.fees, discount));

    return (
        <div className="min-h-screen bg-slate-50 pb-40 lg:pb-0">
            <SkipLink />
            {/* Desktop: top bar + stepper */}
            <HelpTopBar actionLabel="Keluar" actionHref={home().url} />
            <div className="hidden border-b border-slate-200 bg-white lg:block">
                <div className="mx-auto max-w-app px-12 py-6 xl:px-page-x">
                    <BookingStepper step={step} />
                </div>
            </div>

            {/* Mobile: top row + progress */}
            <header className="sticky top-0 z-30 bg-white lg:hidden">
                <div className="flex h-14 items-center gap-1 px-2">
                    <Link
                        href={mobileBackHref}
                        aria-label="Kembali"
                        className="flex size-11 items-center justify-center rounded-full text-slate-900 focus-ring transition-colors hover:bg-slate-100 focus-visible:outline-none"
                    >
                        <ArrowLeft className="size-[22px]" aria-hidden="true" />
                    </Link>
                    <h1 className="flex-1 font-heading text-body-lg font-semibold text-slate-900">
                        {mobileTitle}
                    </h1>
                    <p className="pr-2 text-caption font-medium text-slate-600">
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

            <div className="mx-auto flex max-w-app flex-col gap-8 px-5 pt-4 pb-6 lg:flex-row lg:px-12 lg:pt-10 lg:pb-24 xl:px-page-x">
                <main
                    id="konten"
                    tabIndex={-1}
                    className="flex min-w-0 flex-1 flex-col gap-4 outline-none lg:gap-6"
                >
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
            <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col gap-3 border-t border-slate-200 bg-white px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-lg lg:hidden">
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

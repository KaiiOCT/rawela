import { jadwal } from '@/routes/booking';
import { tracking } from '@/routes';
import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    CircleCheck,
    Landmark,
    Package,
    QrCode,
    CreditCard,
    Timer,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import InputError from '@/components/input-error';
import OptionCard from '@/components/rawela/booking/option-card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import BookingLayout from '@/layouts/booking-layout';
import {
    applyPromo,
    feesWithDiscount,
    formatCountdown,
    ringkasWaktu,
    sumFees,
} from '@/lib/booking';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { BookingSummary, PaymentMethod } from '@/types/rawela';

const BACK_HREF = jadwal().url;
const NEXT_HREF = tracking().url;
const INITIAL_CODE = 'SEHAT15'; // pen: promo sudah terpasang saat halaman dibuka

const methodIcons: Record<PaymentMethod['id'], LucideIcon> = {
    qris: QrCode,
    va: Landmark,
    card: CreditCard,
};

function Card({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) {
    return (
        <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 lg:gap-5 lg:p-7">
            <div className="flex flex-col gap-1">
                <h2 className="font-heading text-lg font-semibold text-slate-900">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-slate-600">{description}</p>
                )}
            </div>
            {children}
        </section>
    );
}

function MobileRow({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-4 text-sm">
            <dt className="text-slate-600">{label}</dt>
            <dd>{children}</dd>
        </div>
    );
}

export default function Pembayaran({
    paymentMethods,
    summary,
    holdSeconds,
}: {
    paymentMethods: PaymentMethod[];
    summary: BookingSummary;
    holdSeconds: number;
}) {
    const subtotal = sumFees(summary.fees);
    const [methodId, setMethodId] = useState<string>(
        () => paymentMethods[0]?.id ?? '',
    );
    const [consent, setConsent] = useState(false);
    const [code, setCode] = useState(INITIAL_CODE);
    const [promo, setPromo] = useState(() =>
        applyPromo(INITIAL_CODE, subtotal),
    );
    const [seconds, setSeconds] = useState(holdSeconds);

    useEffect(() => {
        const id = setInterval(() => {
            setSeconds((s) => {
                if (s <= 1) {
                    clearInterval(id);

                    return 0;
                }

                return s - 1;
            });
        }, 1000);

        return () => clearInterval(id);
    }, []);

    const discount = promo.valid ? -promo.discount : 0;
    const fees = feesWithDiscount(summary.fees, discount);
    const total = sumFees(fees);
    const method = paymentMethods.find((m) => m.id === methodId);
    const expired = seconds <= 0;
    const canPay = Boolean(method) && consent && !expired;
    const waktu = ringkasWaktu(summary.date, summary.time);
    const countdown = formatCountdown(seconds);

    const applyCode = () => setPromo(applyPromo(code, subtotal));
    const pay = () => {
        if (canPay) {
            router.visit(NEXT_HREF);
        }
    };

    return (
        <BookingLayout
            step={7}
            summary={summary}
            discount={discount}
            mobileTitle="Pembayaran"
            mobileBackHref={BACK_HREF}
            mobileBarCaption={
                method ? `Total bayar · ${method.label}` : 'Total bayar'
            }
            mobileBar={
                <Button
                    size="lg"
                    className="w-full"
                    disabled={!canPay}
                    onClick={pay}
                >
                    Bayar sekarang
                    <ArrowRight />
                </Button>
            }
        >
            <Head title="Pembayaran" />

            <div className="hidden flex-col gap-1.5 lg:flex">
                <h1 className="font-heading text-[32px] font-bold text-slate-900">
                    Pilih metode pembayaran
                </h1>
                <p className="text-base text-slate-600">
                    Pesanan #{summary.orderCode} · selesaikan dalam 30 menit
                    agar jadwal tidak dilepas
                </p>
            </div>

            <div
                className={cn(
                    'flex items-center gap-3 rounded-md px-[18px] py-3.5 text-sm font-semibold',
                    expired
                        ? 'bg-danger-bg text-danger'
                        : 'bg-warning-bg text-warning',
                )}
            >
                <Timer className="size-5 shrink-0" aria-hidden="true" />
                {expired ? (
                    <p role="status">
                        Waktu pembayaran habis. Jadwal dilepas, silakan pilih
                        ulang.
                    </p>
                ) : (
                    <p>
                        <span className="lg:hidden">
                            Jadwal {waktu} ditahan selama{' '}
                        </span>
                        <span className="hidden lg:inline">
                            Jadwal {waktu} ditahan untuk Anda selama{' '}
                        </span>
                        <span className="tabular-nums">{countdown}</span>
                    </p>
                )}
            </div>

            {/* Mobile: ringkasan ringkas (desktop memakai kartu samping) */}
            <section
                aria-label="Ringkasan pesanan"
                className="flex flex-col gap-3.5 rounded-lg border border-slate-200 bg-white p-4 lg:hidden"
            >
                <div className="flex items-center gap-3">
                    <span
                        aria-hidden="true"
                        className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary-100 text-primary-800"
                    >
                        <Package className="size-5" />
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <p className="text-[15px] font-semibold text-slate-900">
                            {summary.service.name} · #{summary.orderCode}
                        </p>
                        <p className="text-[13px] text-slate-600">
                            {waktu} · {summary.nurse}
                        </p>
                    </div>
                </div>
                <hr className="border-slate-200" />
                <dl className="flex flex-col gap-2.5">
                    {fees
                        .filter((f) => f.label !== 'Alat medis dasar')
                        .map((fee) => (
                            <MobileRow key={fee.label} label={fee.label}>
                                {fee.amount === null ? (
                                    <span className="font-semibold text-success">
                                        {fee.note}
                                    </span>
                                ) : (
                                    <span
                                        className={
                                            fee.amount < 0
                                                ? 'font-semibold text-success'
                                                : 'font-semibold text-slate-900'
                                        }
                                    >
                                        {fee.amount < 0 ? '−' : ''}
                                        {formatRupiah(Math.abs(fee.amount))}
                                    </span>
                                )}
                            </MobileRow>
                        ))}
                </dl>
                <hr className="border-slate-200" />
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">Total</span>
                    <span className="font-heading text-2xl font-bold text-primary-800">
                        {formatRupiah(total)}
                    </span>
                </div>
            </section>

            <Card
                title="Metode pembayaran"
                description="Semua pembayaran diproses oleh mitra berizin Bank Indonesia"
            >
                <fieldset className="flex min-w-0 flex-col gap-3 lg:gap-4">
                    <legend className="sr-only">Metode pembayaran</legend>
                    {paymentMethods.map((m) => {
                        const selected = m.id === methodId;
                        const Icon = methodIcons[m.id];

                        return (
                            <OptionCard
                                key={m.id}
                                name="metode-pembayaran"
                                value={m.id}
                                checked={selected}
                                onChange={setMethodId}
                                idleClassName="border-slate-300 bg-white hover:border-slate-400"
                                checkedClassName="border-primary-800 bg-primary-50 ring-1 ring-primary-800"
                                className="flex items-center gap-3 rounded-md p-3 lg:gap-4 lg:p-4"
                            >
                                <span
                                    aria-hidden="true"
                                    className="flex size-11 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-900"
                                >
                                    <Icon className="size-5" />
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <span className="text-[15px] font-semibold text-slate-900 lg:text-base">
                                        {m.label}
                                    </span>
                                    <span className="text-[13px] text-slate-600 lg:text-sm">
                                        <span
                                            className={
                                                m.shortDescription
                                                    ? 'lg:hidden'
                                                    : 'hidden'
                                            }
                                        >
                                            {m.shortDescription}
                                        </span>
                                        <span
                                            className={
                                                m.shortDescription
                                                    ? 'hidden lg:inline'
                                                    : undefined
                                            }
                                        >
                                            {m.description}
                                        </span>
                                    </span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150',
                                        selected
                                            ? 'border-primary-800'
                                            : 'border-slate-400',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'size-2.5 rounded-full bg-primary-800 transition-transform duration-150 ease-out motion-reduce:transition-none',
                                            selected ? 'scale-100' : 'scale-0',
                                        )}
                                    />
                                </span>
                            </OptionCard>
                        );
                    })}
                </fieldset>
            </Card>

            <Card title="Kode promo">
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <Input
                            aria-label="Kode promo"
                            aria-invalid={
                                code.trim() !== '' &&
                                !promo.valid &&
                                promo.message !== ''
                            }
                            aria-describedby="promo-result"
                            autoComplete="off"
                            autoCapitalize="characters"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    applyCode();
                                }
                            }}
                        />
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={applyCode}
                        >
                            Pakai
                        </Button>
                    </div>
                    <div id="promo-result" aria-live="polite">
                        {promo.valid ? (
                            <p
                                key={promo.message}
                                className="flex animate-in items-center gap-2 text-sm font-semibold text-success duration-200 fade-in slide-in-from-top-1 motion-reduce:animate-none"
                            >
                                <CircleCheck
                                    className="size-[18px] shrink-0"
                                    aria-hidden="true"
                                />
                                {promo.message}
                            </p>
                        ) : (
                            <InputError
                                key={promo.message}
                                message={promo.message}
                                className="slide-in-from-top-1 motion-reduce:animate-none"
                            />
                        )}
                    </div>
                </div>
            </Card>

            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-slate-600">
                <Checkbox
                    checked={consent}
                    onCheckedChange={(v) => setConsent(v === true)}
                />
                Saya menyetujui syarat &amp; ketentuan serta kebijakan
                pembatalan Rawela.
            </label>

            <div className="hidden items-center justify-between pt-2 lg:flex">
                <Button asChild variant="outline" size="lg">
                    <Link href={BACK_HREF}>Kembali</Link>
                </Button>
                <Button size="lg" disabled={!canPay} onClick={pay}>
                    Bayar {formatRupiah(total)}
                    <ArrowRight />
                </Button>
            </div>
        </BookingLayout>
    );
}

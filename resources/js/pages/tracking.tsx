import { dashboard as akunDashboard } from '@/routes/akun';
import { home } from '@/routes';
import { jadwal } from '@/routes/booking';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Headset,
    MapPin,
    MessageCircle,
    Navigation,
    Phone,
    Star,
    StickyNote,
    Wallet,
} from 'lucide-react';
import type { ReactNode } from 'react';
import AppLogo from '@/components/app-logo';
import RouteMap from '@/components/rawela/tracking/route-map';
import TrackingTimeline from '@/components/rawela/tracking/tracking-timeline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { formatJam, formatRating, formatTanggal } from '@/lib/format';
import type {
    Nurse,
    TrackingStep,
    TrackingTrip,
    Visit,
    VisitStatus,
} from '@/types/rawela';

const HELP_NUMBER = '0811-2233-4455';
const HELP_HREF = 'tel:081122334455';

const statusLabel: Record<VisitStatus, string> = {
    scheduled: 'Terjadwal',
    on_the_way: 'Dalam perjalanan',
    in_progress: 'Sedang berlangsung',
    done: 'Selesai',
    cancelled: 'Dibatalkan',
};

const iconButton =
    'flex size-11 items-center justify-center rounded-full transition-colors duration-200 ease-out focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none';

function StatusBadge({ status }: { status: VisitStatus }) {
    return (
        <Badge variant={status === 'cancelled' ? 'danger' : 'info'}>
            {status === 'on_the_way' && <Navigation aria-hidden="true" />}
            {statusLabel[status]}
        </Badge>
    );
}

function DetailRow({
    icon,
    label,
    children,
}: {
    icon: ReactNode;
    label: string;
    children: ReactNode;
}) {
    return (
        <div className="flex gap-3">
            <span aria-hidden="true" className="mt-0.5 text-slate-600">
                {icon}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <dt className="text-[13px] text-slate-600">{label}</dt>
                <dd className="text-sm text-slate-900">{children}</dd>
            </div>
        </div>
    );
}

export default function Tracking({
    order,
    nurse,
    steps,
    eta,
    trip,
}: {
    order: Visit;
    nurse: Nurse;
    steps: TrackingStep[];
    eta: string;
    trip: TrackingTrip;
}) {
    const getInitials = useInitials();
    const shortName = nurse.name.split(',')[0];
    // Gelar tidak dihitung sebagai inisial (sama seperti kartu perawat di landing).
    const initials = getInitials(shortName.replace(/^(dr\.|Ners)\s+/, ''));
    const plate = trip.vehicle.split(' · ')[1] ?? trip.vehicle;
    const etaShort = eta.replace(/ lagi$/, '');
    const when = formatTanggal(order.date, { weekday: true }).replace(
        / \d{4}$/,
        '',
    );

    return (
        <>
            <Head title="Lacak pesanan" />
            <div className="min-h-screen bg-slate-50">
                {/* Desktop: top bar */}
                <header className="hidden border-b border-slate-200 bg-white lg:block">
                    <div className="mx-auto flex max-w-[1440px] items-center justify-between px-12 py-[18px] xl:px-[120px]">
                        <Link
                            href={home().url}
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
                                Butuh bantuan? {HELP_NUMBER}
                            </span>
                            <Button asChild variant="outline" size="sm">
                                <Link href={akunDashboard().url}>
                                    Pesanan saya
                                </Link>
                            </Button>
                        </div>
                    </div>
                </header>

                {/* Mobile: top row */}
                <header className="sticky top-0 z-30 flex h-14 items-center gap-1 bg-white px-2 lg:hidden">
                    <Link
                        href={akunDashboard().url}
                        aria-label="Kembali"
                        className={`${iconButton} text-slate-900 hover:bg-slate-100`}
                    >
                        <ArrowLeft className="size-[22px]" aria-hidden="true" />
                    </Link>
                    <h1 className="flex-1 font-heading text-[17px] font-semibold text-slate-900">
                        Lacak pesanan
                    </h1>
                    <a
                        href={HELP_HREF}
                        aria-label={`Hubungi bantuan ${HELP_NUMBER}`}
                        className={`${iconButton} text-slate-900 hover:bg-slate-100`}
                    >
                        <Headset className="size-[22px]" aria-hidden="true" />
                    </a>
                </header>

                <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row lg:gap-8 lg:px-12 lg:pt-8 lg:pb-20 xl:px-[120px]">
                    <div className="lg:flex lg:min-w-0 lg:flex-1 lg:flex-col">
                        <RouteMap
                            initials={initials}
                            eta={eta}
                            route={trip.route}
                            addressShort={trip.addressShort}
                            className="lg:flex-1"
                        />
                    </div>

                    <main className="flex min-w-0 flex-col gap-4 rounded-t-xl bg-slate-50 px-5 pt-3 pb-8 lg:w-[440px] lg:shrink-0 lg:gap-4 lg:p-0">
                        {/* Mobile: handle + ETA */}
                        <div
                            aria-hidden="true"
                            className="mx-auto h-1 w-10 rounded-sm bg-slate-300 lg:hidden"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 lg:hidden">
                            <div className="flex flex-col gap-0.5">
                                <p className="text-[13px] font-medium text-slate-600">
                                    Perkiraan tiba
                                </p>
                                <p className="font-heading text-2xl font-bold text-slate-900">
                                    {etaShort}
                                </p>
                                <p className="text-[13px] text-slate-600">
                                    {trip.route}
                                </p>
                            </div>
                            <StatusBadge status={order.status} />
                        </div>

                        {/* Desktop: kepala pesanan */}
                        <section
                            aria-labelledby="order-title"
                            className="hidden flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6 lg:flex"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-[13px] font-medium text-slate-600">
                                    #{order.code} · {when} ·{' '}
                                    {formatJam(order.time, { wib: false })}
                                </p>
                                <StatusBadge status={order.status} />
                            </div>
                            <h1
                                id="order-title"
                                className="font-heading text-2xl font-bold text-slate-900"
                            >
                                {order.service}
                            </h1>
                            <p className="text-sm text-slate-600">
                                Pasien: {trip.patient}
                            </p>
                        </section>

                        {/* Kartu perawat */}
                        <section
                            aria-label="Perawat bertugas"
                            className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 lg:p-6"
                        >
                            <div className="flex items-center gap-2 lg:gap-3.5">
                                <span
                                    aria-hidden="true"
                                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-50 font-heading font-bold text-primary-800 lg:size-14 lg:text-base"
                                >
                                    {initials}
                                </span>
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <p className="font-semibold text-slate-900">
                                        <span className="lg:hidden">
                                            {shortName}
                                        </span>
                                        <span className="hidden lg:inline">
                                            {nurse.name}
                                        </span>
                                    </p>
                                    <p className="flex flex-wrap items-center gap-x-1 text-[13px] text-slate-600 lg:text-sm">
                                        <span className="hidden lg:inline">
                                            {nurse.str} ·
                                        </span>
                                        <Star
                                            aria-hidden="true"
                                            className="size-3.5 fill-rating text-rating"
                                        />
                                        <span>
                                            <span className="sr-only">
                                                Rating{' '}
                                            </span>
                                            {formatRating(nurse.rating)}
                                            <span className="hidden lg:inline">
                                                {' '}
                                                ({nurse.reviews})
                                            </span>
                                            <span className="lg:hidden">
                                                {' '}
                                                · {plate}
                                            </span>
                                        </span>
                                    </p>
                                    <p className="hidden text-sm text-slate-600 lg:block">
                                        {trip.vehicle}
                                    </p>
                                </div>
                                {/* Mobile: tombol ikon (tanpa nomor di pen, jadi belum tersambung) */}
                                <div className="flex gap-1 lg:hidden">
                                    <button
                                        type="button"
                                        aria-label={`Chat ${shortName}`}
                                        className={`${iconButton} bg-primary-50 text-primary-800 hover:bg-primary-100`}
                                    >
                                        <MessageCircle
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Telepon ${shortName}`}
                                        className={`${iconButton} bg-primary-50 text-primary-800 hover:bg-primary-100`}
                                    >
                                        <Phone
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                            </div>
                            <div className="hidden gap-3 lg:flex">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    aria-label={`Chat ${shortName}`}
                                >
                                    Chat
                                    <MessageCircle aria-hidden="true" />
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    aria-label={`Telepon ${shortName}`}
                                >
                                    Telepon
                                    <Phone aria-hidden="true" />
                                </Button>
                            </div>
                        </section>

                        <TrackingTimeline steps={steps} />

                        <section
                            aria-labelledby="visit-detail-title"
                            className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 lg:p-6"
                        >
                            <h2
                                id="visit-detail-title"
                                className="font-heading text-base font-semibold text-slate-900"
                            >
                                Detail kunjungan
                            </h2>
                            <dl className="flex flex-col gap-3">
                                <DetailRow
                                    icon={<MapPin className="size-[18px]" />}
                                    label="Alamat"
                                >
                                    {trip.address}
                                </DetailRow>
                                <DetailRow
                                    icon={
                                        <StickyNote className="size-[18px]" />
                                    }
                                    label="Catatan"
                                >
                                    {trip.notes}
                                </DetailRow>
                                <DetailRow
                                    icon={<Wallet className="size-[18px]" />}
                                    label="Pembayaran"
                                >
                                    {trip.payment}
                                </DetailRow>
                            </dl>
                        </section>

                        <div className="flex items-center justify-between gap-3 px-2 py-1">
                            <Button
                                asChild
                                variant="ghost"
                                size="sm"
                                className="min-h-11"
                            >
                                <Link href={jadwal().url}>
                                    Ubah jadwal
                                    <ArrowRight aria-hidden="true" />
                                </Link>
                            </Button>
                            <button
                                type="button"
                                className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-danger transition-colors duration-200 ease-out hover:bg-danger-bg focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none"
                            >
                                Batalkan pesanan
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}

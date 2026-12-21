import { dashboard as akunDashboard } from '@/routes/akun';
import { jadwal } from '@/routes/booking';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Headset,
    MapPin,
    MessageCircle,
    Phone,
    Star,
    StickyNote,
    Wallet,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import HelpTopBar from '@/components/rawela/booking/help-top-bar';
import NurseAvatar from '@/components/rawela/nurse-avatar';
import SkipLink from '@/components/rawela/skip-link';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import RouteMap from '@/components/rawela/tracking/route-map';
import TrackingTimeline from '@/components/rawela/tracking/tracking-timeline';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { HELP_HREF, HELP_NUMBER, WHATSAPP_URL } from '@/lib/contact';
import {
    formatJam,
    formatRating,
    formatTanggal,
    nurseInitials,
} from '@/lib/format';
import type {
    Nurse,
    TrackingStep,
    TrackingTrip,
    Visit,
    VisitStatus,
} from '@/types/rawela';

// Nomor bantuan Rawela, bukan nomor pribadi perawat.
const CHAT_LABEL = 'Chat Rawela lewat WhatsApp';
const CALL_LABEL = `Telepon Rawela ${HELP_NUMBER}`;

const iconButton =
    'flex size-11 items-center justify-center rounded-full transition-colors duration-200 ease-out focus-ring focus-visible:outline-none';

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
                <dt className="text-caption text-slate-600">{label}</dt>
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
    // shortcut: pembatalan hanya di sisi klien, sambungkan ke endpoint saat backend ada
    const [cancelled, setCancelled] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const noticeRef = useRef<HTMLDivElement>(null);
    const status: VisitStatus = cancelled ? 'cancelled' : order.status;
    const shortName = nurse.name.split(',')[0];
    const plate = trip.vehicle.split(' · ')[1] ?? trip.vehicle;
    const etaShort = eta.replace(/ lagi$/, '');
    const when = formatTanggal(order.date, { weekday: true, year: false });

    // Dialog ikut hilang bersama pemicunya, jadi fokus dipindah ke pemberitahuan setelah render.
    useEffect(() => {
        if (cancelled) noticeRef.current?.focus();
    }, [cancelled]);

    const confirmCancel = () => {
        setCancelled(true);
        setConfirmOpen(false);
        toast.success('Pesanan dibatalkan');
    };

    return (
        <>
            <Head title="Lacak pesanan" />
            <div className="min-h-screen bg-slate-50">
                <SkipLink />
                <HelpTopBar
                    actionLabel="Pesanan saya"
                    actionHref={akunDashboard().url}
                />

                {/* Mobile: top row */}
                <header className="sticky top-0 z-30 flex h-14 items-center gap-1 bg-white px-2 lg:hidden">
                    <Link
                        href={akunDashboard().url}
                        aria-label="Kembali"
                        className={`${iconButton} text-slate-900 hover:bg-slate-100`}
                    >
                        <ArrowLeft className="size-[22px]" aria-hidden="true" />
                    </Link>
                    <h1 className="flex-1 font-heading text-body-lg font-semibold text-slate-900">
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

                <div className="mx-auto flex max-w-app flex-col lg:flex-row lg:gap-8 lg:px-12 lg:pt-8 lg:pb-20 xl:px-page-x">
                    {!cancelled && (
                        <div className="lg:flex lg:min-w-0 lg:flex-1 lg:flex-col">
                            <RouteMap
                                initials={nurseInitials(nurse.name)}
                                eta={eta}
                                route={trip.route}
                                addressShort={trip.addressShort}
                                className="lg:flex-1"
                            />
                        </div>
                    )}

                    <main
                        id="konten"
                        tabIndex={-1}
                        className={cn(
                            'flex min-w-0 flex-col gap-4 rounded-t-xl bg-slate-50 px-5 pt-3 pb-8 outline-none lg:w-[440px] lg:shrink-0 lg:p-0',
                            cancelled && 'lg:mx-auto',
                        )}
                    >
                        {cancelled && (
                            <div
                                ref={noticeRef}
                                role="status"
                                tabIndex={-1}
                                className="flex flex-col gap-3 rounded-lg border border-red-200 bg-danger-bg p-5 focus-ring outline-none"
                            >
                                <p className="font-heading text-lg font-semibold text-danger">
                                    Pesanan dibatalkan
                                </p>
                                <p className="text-sm text-slate-900">
                                    Perawat tidak akan datang ke alamat Anda.
                                    Butuh kunjungan lain? Pesan jadwal baru
                                    kapan saja.
                                </p>
                                <Button
                                    asChild
                                    size="sm"
                                    className="self-start"
                                >
                                    <Link href={jadwal().url}>
                                        Pesan jadwal baru
                                        <ArrowRight aria-hidden="true" />
                                    </Link>
                                </Button>
                            </div>
                        )}
                        {/* Mobile: handle + ETA */}
                        <div
                            aria-hidden="true"
                            className="mx-auto h-1 w-10 rounded-sm bg-slate-300 lg:hidden"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 lg:hidden">
                            {cancelled ? (
                                <p className="text-caption font-medium text-slate-600">
                                    #{order.code}
                                </p>
                            ) : (
                                <div className="flex flex-col gap-0.5">
                                    <p className="text-caption font-medium text-slate-600">
                                        Perkiraan tiba
                                    </p>
                                    <p className="font-heading text-2xl font-bold text-slate-900">
                                        {etaShort}
                                    </p>
                                    <p className="text-caption text-slate-600">
                                        {trip.route}
                                    </p>
                                </div>
                            )}
                            <VisitStatusBadge status={status} />
                        </div>

                        {/* Desktop: kepala pesanan */}
                        <section
                            aria-labelledby="order-title"
                            className="hidden flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6 lg:flex"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-caption font-medium text-slate-600">
                                    #{order.code} · {when} ·{' '}
                                    {formatJam(order.time, { wib: false })}
                                </p>
                                <VisitStatusBadge status={status} />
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
                                <NurseAvatar
                                    nurse={nurse}
                                    className="size-12 lg:size-14 lg:text-base"
                                />
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <p className="font-semibold text-slate-900">
                                        <span className="lg:hidden">
                                            {shortName}
                                        </span>
                                        <span className="hidden lg:inline">
                                            {nurse.name}
                                        </span>
                                    </p>
                                    <p className="flex flex-wrap items-center gap-x-1 text-caption text-slate-600 lg:text-sm">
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
                                {/* Mobile: tombol ikon ke WhatsApp dan telepon bantuan Rawela */}
                                <div className="flex gap-1 lg:hidden">
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={CHAT_LABEL}
                                        className={`${iconButton} bg-primary-50 text-primary-800 hover:bg-primary-100`}
                                    >
                                        <MessageCircle
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </a>
                                    <a
                                        href={HELP_HREF}
                                        aria-label={CALL_LABEL}
                                        className={`${iconButton} bg-primary-50 text-primary-800 hover:bg-primary-100`}
                                    >
                                        <Phone
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>
                            <div className="hidden gap-3 lg:flex">
                                <Button
                                    asChild
                                    variant="outline"
                                    className="flex-1"
                                >
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={CHAT_LABEL}
                                    >
                                        Chat
                                        <MessageCircle aria-hidden="true" />
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="flex-1"
                                >
                                    <a href={HELP_HREF} aria-label={CALL_LABEL}>
                                        Telepon
                                        <Phone aria-hidden="true" />
                                    </a>
                                </Button>
                            </div>
                        </section>

                        {!cancelled && <TrackingTimeline steps={steps} />}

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

                        {!cancelled && (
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
                                <Dialog
                                    open={confirmOpen}
                                    onOpenChange={setConfirmOpen}
                                >
                                    <DialogTrigger asChild>
                                        <button
                                            type="button"
                                            className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-danger focus-ring transition-colors duration-200 ease-out hover:bg-danger-bg focus-visible:outline-none"
                                        >
                                            Batalkan pesanan
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>
                                                Batalkan pesanan ini?
                                            </DialogTitle>
                                            <DialogDescription>
                                                Pesanan #{order.code} (
                                                {order.service}) akan dibatalkan
                                                dan perawat tidak akan berangkat
                                                ke alamat Anda. Tindakan ini
                                                tidak dapat diurungkan.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <DialogClose asChild>
                                                <Button variant="outline">
                                                    Tidak
                                                </Button>
                                            </DialogClose>
                                            <Button
                                                variant="destructive"
                                                onClick={confirmCancel}
                                            >
                                                Ya, batalkan
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}

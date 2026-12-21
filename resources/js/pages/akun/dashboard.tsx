import { dashboard as akunDashboard } from '@/routes/akun';
import { tracking } from '@/routes';
import { jadwal, pembayaran } from '@/routes/booking';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Bell,
    CalendarDays,
    CalendarPlus,
    ChevronRight,
    CircleCheck,
    Headset,
    History,
    Home,
    Plus,
    UserRound,
    Users,
    Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import VisitStatusBadge from '@/components/rawela/dashboard/visit-status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import DashboardLayout from '@/layouts/dashboard-layout';
import { formatJam, formatTanggal } from '@/lib/format';
import type { NavItem, Patient, Visit } from '@/types/rawela';

type Props = {
    user: { name: string; subtitle: string };
    dateLine: string;
    activeVisit: Visit | null;
    upcoming: Visit[];
    patients: Patient[];
    history: Visit[];
};

const nav: NavItem[] = [
    { label: 'Beranda', icon: Home, href: akunDashboard().url, active: true },
    {
        label: 'Pesanan saya',
        icon: CalendarDays,
        href: tracking().url,
        badge: '2',
    },
    { label: 'Riwayat', icon: History },
    { label: 'Pasien', icon: Users, badge: '2' },
    { label: 'Profil', icon: UserRound },
];

const mobileTabs: NavItem[] = [
    { label: 'Beranda', icon: Home, href: akunDashboard().url, active: true },
    { label: 'Pesanan', icon: CalendarDays, href: tracking().url },
    { label: 'Riwayat', icon: History },
    { label: 'Profil', icon: UserRound },
];

const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const cardClass = 'flex flex-col gap-4 rounded-lg bg-white p-5 lg:p-6';

/** Nama perawat/dokter tanpa gelar depan dan belakang: "Ners Budi Santoso, S.Kep" → "Budi Santoso". */
function nurseInitials(name: string) {
    const words = name
        .split(',')[0]
        .replace(/^(Ners|dr\.)\s+/i, '')
        .split(/\s+/)
        .filter(Boolean);

    const last = words[words.length - 1] ?? '';

    return (
        (words[0]?.[0] ?? '') + (words.length > 1 ? last[0] : '')
    ).toUpperCase();
}

function SectionHead({
    id,
    title,
    action,
}: {
    id: string;
    title: string;
    action?: ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-3">
            <h2
                id={id}
                className="font-heading text-[17px] font-semibold text-slate-900 lg:text-lg"
            >
                {title}
            </h2>
            {action}
        </div>
    );
}

function EmptyState({ text, action }: { text: string; action?: ReactNode }) {
    return (
        <div className="flex flex-col items-start gap-3 rounded-md bg-slate-50 p-4">
            <p className="text-sm text-slate-600">{text}</p>
            {action}
        </div>
    );
}

const orderButton = (
    <Button asChild variant="outline" size="sm">
        <Link href={jadwal().url}>Pesan layanan</Link>
    </Button>
);

function SeeAll({ label = 'Lihat semua' }: { label?: string }) {
    return (
        <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-mr-2 h-11 lg:h-9"
        >
            {label}
            <ArrowRight className="size-4 max-lg:hidden" aria-hidden="true" />
        </Button>
    );
}

function PaymentBadge({ paid }: { paid: boolean }) {
    return paid ? (
        <Badge variant="info">
            <CircleCheck aria-hidden="true" />
            Pembayaran berhasil
        </Badge>
    ) : (
        <Badge variant="warning">
            <Wallet aria-hidden="true" />
            Menunggu pembayaran
        </Badge>
    );
}

function ActiveVisit({ visit }: { visit: Visit | null }) {
    if (!visit) {
        return (
            <section aria-label="Kunjungan aktif" className={cardClass}>
                <EmptyState
                    text="Belum ada kunjungan aktif."
                    action={orderButton}
                />
            </section>
        );
    }

    const shortPatient = (visit.patient ?? '').split(' ').slice(0, 2).join(' ');

    return (
        <section
            aria-label="Kunjungan aktif"
            className="flex flex-col gap-4 rounded-xl bg-primary-800 p-5 lg:flex-row lg:items-center lg:gap-6 lg:p-7"
        >
            <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-6">
                <span
                    aria-hidden="true"
                    className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-primary-100 font-heading text-lg font-bold text-primary-800 lg:size-[72px] lg:text-2xl"
                >
                    {nurseInitials(visit.nurse)}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <p className="text-xs font-semibold tracking-wide text-primary-100 uppercase">
                        Kunjungan hari ini
                        <span className="max-lg:hidden"> · #{visit.code}</span>
                    </p>
                    <p className="font-heading text-lg leading-snug font-bold text-white lg:text-[26px]">
                        {visit.eta}
                        <span className="max-lg:hidden"> lagi</span>
                    </p>
                    <p className="text-[13px] text-primary-100 lg:text-[15px]">
                        {visit.service} ·{' '}
                        <span className="lg:hidden">{shortPatient}</span>
                        <span className="max-lg:hidden">{visit.patient}</span>
                        {visit.address && (
                            <span className="max-lg:hidden">
                                {' '}
                                · {visit.address}
                            </span>
                        )}
                    </p>
                </div>
            </div>
            <Button
                asChild
                variant="inverse"
                className="h-11 w-full px-5 lg:h-[52px] lg:w-auto lg:px-7"
            >
                <Link href={tracking().url}>
                    Lacak perawat
                    <ArrowRight aria-hidden="true" />
                </Link>
            </Button>
        </section>
    );
}

function QuickActions() {
    const items: { label: string; icon: LucideIcon; href: string }[] = [
        { label: 'Pesan', icon: CalendarPlus, href: jadwal().url },
        { label: 'Riwayat', icon: History, href: '#riwayat' },
        { label: 'Pasien', icon: Users, href: '#pasien' },
        { label: 'Bantuan', icon: Headset, href: 'tel:081122334455' },
    ];

    return (
        <nav
            aria-label="Aksi cepat"
            className="grid grid-cols-4 gap-3 lg:hidden"
        >
            {items.map(({ label, icon: Icon, href }) => (
                <a
                    key={label}
                    href={href}
                    className="flex min-h-11 flex-col items-center gap-2 rounded-lg text-[13px] font-medium text-slate-900 outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
                >
                    <span className="flex size-14 items-center justify-center rounded-lg bg-white">
                        <Icon
                            className="size-6 text-primary-800"
                            aria-hidden="true"
                        />
                    </span>
                    {label}
                </a>
            ))}
        </nav>
    );
}

function Upcoming({ visits }: { visits: Visit[] }) {
    return (
        <section
            aria-labelledby="mendatang"
            className={`${cardClass} min-w-0 flex-1 max-lg:bg-transparent max-lg:p-0`}
        >
            <SectionHead
                id="mendatang"
                title="Kunjungan mendatang"
                action={<SeeAll />}
            />
            {visits.length === 0 ? (
                <EmptyState
                    text="Belum ada kunjungan mendatang."
                    action={orderButton}
                />
            ) : (
                <ul className="flex flex-col gap-3 lg:gap-1">
                    {visits.map((v) => {
                        const day =
                            HARI[new Date(`${v.date}T00:00:00Z`).getUTCDay()];
                        const num = Number(v.date.split('-')[2]);

                        return (
                            <li
                                key={v.code}
                                className="flex items-start gap-4 rounded-md bg-white p-4 lg:bg-transparent lg:px-0"
                            >
                                <div className="flex h-[60px] w-14 shrink-0 flex-col items-center justify-center rounded-md bg-primary-50 text-primary-800">
                                    <span className="text-[13px] font-medium">
                                        {day}
                                    </span>
                                    <span className="font-heading text-[22px] leading-none font-bold">
                                        {num}
                                    </span>
                                </div>
                                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                                    <p className="font-heading text-base font-semibold text-slate-900">
                                        {v.service}
                                    </p>
                                    <p className="text-sm text-slate-600">
                                        <span className="lg:hidden">
                                            {[
                                                v.patientShort ?? v.patient,
                                                formatJam(v.time, {
                                                    wib: false,
                                                }),
                                            ].join(' · ')}
                                        </span>
                                        <span className="max-lg:hidden">
                                            {[
                                                v.patient,
                                                formatJam(v.time, {
                                                    wib: false,
                                                }),
                                                v.nurse,
                                            ]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </span>
                                    </p>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <PaymentBadge paid={!!v.paid} />
                                        {!v.paid && (
                                            <Button
                                                asChild
                                                size="sm"
                                                className="h-11 lg:h-9"
                                            >
                                                <Link href={pembayaran().url}>
                                                    Bayar
                                                    <ArrowRight
                                                        className="size-4"
                                                        aria-hidden="true"
                                                    />
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}

function Patients({ patients }: { patients: Patient[] }) {
    const getInitials = useInitials();

    return (
        <section
            id="pasien"
            aria-labelledby="pasien-saya"
            className={`${cardClass} w-full scroll-mt-20 max-lg:bg-transparent max-lg:p-0 lg:w-[420px] lg:shrink-0`}
        >
            <SectionHead
                id="pasien-saya"
                title="Pasien saya"
                action={
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="-mr-2 h-11 lg:hidden"
                    >
                        Kelola
                    </Button>
                }
            />
            {patients.length === 0 ? (
                <EmptyState text="Belum ada pasien tersimpan." />
            ) : (
                <ul className="flex flex-col gap-3 lg:gap-1">
                    {patients.map((p) => (
                        <li
                            key={p.id}
                            className="flex items-center gap-3.5 rounded-lg bg-white p-3 lg:p-3"
                        >
                            <span
                                aria-hidden="true"
                                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700"
                            >
                                {getInitials(p.name)}
                            </span>
                            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <p className="text-base font-semibold text-slate-900">
                                    {p.name} · {p.relation}
                                    <span className="max-lg:hidden">
                                        {' '}
                                        · {p.age} th
                                    </span>
                                </p>
                                {p.note && (
                                    <p className="text-sm text-slate-600">
                                        {p.note}
                                    </p>
                                )}
                            </div>
                            <ChevronRight
                                className="size-5 shrink-0 text-slate-500"
                                aria-hidden="true"
                            />
                        </li>
                    ))}
                </ul>
            )}
            <Button
                type="button"
                variant="outline"
                className="self-start max-lg:hidden"
            >
                <Plus aria-hidden="true" />
                Tambah pasien
            </Button>
        </section>
    );
}

function HistoryList({ visits }: { visits: Visit[] }) {
    return (
        <section
            id="riwayat"
            aria-labelledby="riwayat-kunjungan"
            className={`${cardClass} scroll-mt-20 max-lg:bg-transparent max-lg:p-0`}
        >
            <SectionHead
                id="riwayat-kunjungan"
                title="Riwayat kunjungan"
                action={
                    visits.length > 0 ? (
                        <SeeAll label="Lihat semua riwayat" />
                    ) : undefined
                }
            />
            {visits.length === 0 ? (
                <EmptyState
                    text="Belum ada riwayat kunjungan."
                    action={orderButton}
                />
            ) : (
                <ul className="flex flex-col gap-3 lg:gap-0">
                    {visits.map((v) => (
                        <li
                            key={v.code}
                            className="flex flex-col gap-2 rounded-lg bg-white p-4 lg:flex-row lg:items-center lg:gap-4 lg:rounded-none lg:border-t lg:border-slate-100 lg:px-0 lg:py-3.5 lg:first:border-t-0"
                        >
                            <p className="text-sm font-medium text-slate-600 lg:w-[140px] lg:shrink-0">
                                {formatTanggal(v.date)}
                            </p>
                            <p className="font-heading text-[15px] font-semibold text-slate-900 lg:w-[200px] lg:shrink-0">
                                {v.service}
                            </p>
                            <p className="text-sm text-slate-600 lg:min-w-0 lg:flex-1">
                                {[v.nurse, v.patient]
                                    .filter(Boolean)
                                    .join(' · ')}
                            </p>
                            <div className="flex items-center justify-between gap-3 lg:contents">
                                <VisitStatusBadge status={v.status} />
                                <div className="lg:flex lg:w-[150px] lg:justify-end">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-11 lg:h-9"
                                    >
                                        {v.reviewed
                                            ? 'Lihat laporan'
                                            : 'Beri ulasan'}
                                    </Button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default function Dashboard({
    user,
    dateLine,
    activeVisit,
    upcoming,
    patients,
    history,
}: Props) {
    const firstName = user.name.split(' ')[0];

    return (
        <DashboardLayout
            nav={nav}
            user={user}
            greeting="Selamat pagi,"
            mobileTabs={mobileTabs}
            headerAction={
                <button
                    type="button"
                    aria-label="Notifikasi"
                    className="relative flex size-11 shrink-0 items-center justify-center rounded-full text-slate-900 transition-colors duration-200 ease-out outline-none hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40"
                >
                    <Bell className="size-5" aria-hidden="true" />
                    <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-danger-solid" />
                </button>
            }
        >
            <Head title="Dashboard" />
            <div className="hidden items-center justify-between gap-4 lg:flex">
                <div className="flex flex-col gap-1">
                    <h1 className="font-heading text-[32px] leading-tight font-bold text-slate-900">
                        Selamat pagi, {firstName}
                    </h1>
                    <p className="text-base text-slate-600">{dateLine}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        aria-label="Notifikasi"
                        className="flex size-11 items-center justify-center rounded-full bg-white text-slate-900 transition-colors duration-200 ease-out outline-none hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40"
                    >
                        <Bell className="size-5" aria-hidden="true" />
                    </button>
                    <Button asChild>
                        <Link href={jadwal().url}>
                            Pesan kunjungan
                            <ArrowRight aria-hidden="true" />
                        </Link>
                    </Button>
                </div>
            </div>

            <ActiveVisit visit={activeVisit} />
            <QuickActions />

            <div className="flex flex-col gap-6 lg:flex-row">
                <Upcoming visits={upcoming} />
                <Patients patients={patients} />
            </div>

            <HistoryList visits={history} />
        </DashboardLayout>
    );
}

import {
    CalendarDays,
    ClipboardList,
    LayoutDashboard,
    Settings,
    Star,
    Stethoscope,
    Users,
    Wallet,
} from 'lucide-react';
import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { dashboard, logout } from '@/routes';
import { edit as editProfile } from '@/routes/profile';
import {
    jadwal,
    keuangan,
    pasien,
    pesanan,
    tenagaMedis,
    ulasan,
} from '@/routes/admin';
import DashboardLayout from '@/layouts/dashboard-layout';
import type { Auth } from '@/types';
import type { NavItem } from '@/types/rawela';

export type AdminKey =
    | 'ringkasan'
    | 'pesanan'
    | 'jadwal'
    | 'tenaga-medis'
    | 'pasien'
    | 'keuangan'
    | 'ulasan'
    | 'pengaturan';

const items: (Omit<NavItem, 'active'> & { key: AdminKey })[] = [
    {
        key: 'ringkasan',
        label: 'Ringkasan',
        icon: LayoutDashboard,
        href: dashboard().url,
    },
    {
        key: 'pesanan',
        label: 'Pesanan',
        icon: ClipboardList,
        href: pesanan().url,
        badge: '12',
    },
    {
        key: 'jadwal',
        label: 'Jadwal',
        icon: CalendarDays,
        href: jadwal().url,
    },
    {
        key: 'tenaga-medis',
        label: 'Tenaga medis',
        icon: Stethoscope,
        href: tenagaMedis().url,
        badge: '3',
    },
    { key: 'pasien', label: 'Pasien', icon: Users, href: pasien().url },
    { key: 'keuangan', label: 'Keuangan', icon: Wallet, href: keuangan().url },
    { key: 'ulasan', label: 'Ulasan', icon: Star, href: ulasan().url },
    {
        key: 'pengaturan',
        label: 'Pengaturan',
        icon: Settings,
        href: editProfile().url,
    },
];

/** `title` = h1 (header mobile + kepala desktop), `subtitle` di bawahnya, `actions` di kanan kepala desktop. */
export default function AdminLayout({
    title,
    subtitle,
    actions,
    active,
    children,
}: {
    title: string;
    subtitle?: ReactNode;
    actions?: ReactNode;
    active: AdminKey;
    children: ReactNode;
}) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const nav: NavItem[] = items.map(({ key, ...item }) => ({
        ...item,
        active: key === active,
    }));

    return (
        <DashboardLayout
            nav={nav}
            user={{ name: auth.user.name, subtitle: 'Admin operasional' }}
            badge="Admin"
            title={title}
            showHelp={false}
            logout={{ href: logout().url, method: 'post' }}
            navLabel="Menu admin"
            sidebarLabel="Navigasi admin"
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="hidden font-heading text-heading leading-tight font-bold text-slate-900 lg:block">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-body-sm text-slate-600">
                            {subtitle}
                        </p>
                    )}
                </div>
                {actions}
            </div>
            {children}
        </DashboardLayout>
    );
}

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
import type { ReactNode } from 'react';
import { dashboard } from '@/routes';
import {
    jadwal,
    keuangan,
    pasien,
    pesanan,
    tenagaMedis,
    ulasan,
} from '@/routes/admin';
import DashboardLayout from '@/layouts/dashboard-layout';
import type { NavItem } from '@/types/rawela';

export type AdminKey =
    | 'ringkasan'
    | 'pesanan'
    | 'jadwal'
    | 'tenaga-medis'
    | 'pasien'
    | 'keuangan'
    | 'ulasan';

// Item tanpa href belum punya halaman (tampil nonaktif).
const items: (Omit<NavItem, 'active'> & { key?: AdminKey })[] = [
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
    { label: 'Pengaturan', icon: Settings },
];

export default function AdminLayout({
    user,
    title,
    active,
    children,
}: {
    user: { name: string; subtitle: string };
    title: string;
    active: AdminKey;
    children: ReactNode;
}) {
    const nav: NavItem[] = items.map(({ key, ...item }) => ({
        ...item,
        active: key === active,
    }));

    return (
        <DashboardLayout
            nav={nav}
            user={user}
            badge="Admin"
            title={title}
            showHelp={false}
            navLabel="Menu admin"
            sidebarLabel="Navigasi admin"
        >
            {children}
        </DashboardLayout>
    );
}

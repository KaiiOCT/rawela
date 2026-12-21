import { dashboard as adminDashboard } from '@/routes/admin';
import { Head } from '@inertiajs/react';
import {
    ArrowRight,
    ClipboardList,
    CalendarDays,
    CreditCard,
    IdCard,
    LayoutDashboard,
    Settings,
    Star,
    Stethoscope,
    UserRoundX,
    Users,
    Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import OrdersTable from '@/components/rawela/admin/orders-table';
import RevenueChart from '@/components/rawela/admin/revenue-chart';
import StatCard from '@/components/rawela/admin/stat-card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/layouts/dashboard-layout';
import { cn } from '@/lib/utils';
import type {
    AdminAlert,
    AdminStat,
    ChartBar,
    NavItem,
    Order,
} from '@/types/rawela';

type Props = {
    user: { name: string; subtitle: string };
    dateLine: string;
    stats: AdminStat[];
    revenue: ChartBar[];
    alerts: AdminAlert[];
    orders: Order[];
};

const nav: NavItem[] = [
    {
        label: 'Ringkasan',
        icon: LayoutDashboard,
        href: adminDashboard().url,
        active: true,
    },
    { label: 'Pesanan', icon: ClipboardList, badge: '12' },
    { label: 'Jadwal', icon: CalendarDays },
    { label: 'Tenaga medis', icon: Stethoscope, badge: '3' },
    { label: 'Pasien', icon: Users },
    { label: 'Keuangan', icon: Wallet },
    { label: 'Ulasan', icon: Star },
    { label: 'Pengaturan', icon: Settings },
];

const alertStyle: Record<
    AdminAlert['tone'],
    { icon: LucideIcon; box: string; text: string }
> = {
    warning: { icon: UserRoundX, box: 'bg-warning-bg', text: 'text-warning' },
    danger: { icon: CreditCard, box: 'bg-danger-bg', text: 'text-danger' },
    info: { icon: IdCard, box: 'bg-info-bg', text: 'text-info' },
};

export default function AdminDashboard({
    user,
    dateLine,
    stats,
    revenue,
    alerts,
    orders,
}: Props) {
    const total = revenue.reduce((sum, bar) => sum + bar.amount, 0);
    const average = revenue.length ? Math.round(total / revenue.length) : 0;

    return (
        <DashboardLayout
            nav={nav}
            user={user}
            badge="Admin"
            title="Ringkasan operasional"
            showHelp={false}
            navLabel="Menu admin"
            sidebarLabel="Navigasi admin"
        >
            <Head title="Dashboard admin" />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="hidden font-heading text-[28px] leading-tight font-bold text-slate-900 lg:block">
                        Ringkasan operasional
                    </h1>
                    <p className="text-[15px] text-slate-600">{dateLine}</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                    >
                        Hari ini
                    </Button>
                    <Button type="button">
                        Buat pesanan
                        <ArrowRight aria-hidden="true" />
                    </Button>
                </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.label} stat={stat} />
                ))}
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:flex-row">
                <RevenueChart
                    title="Pesanan 7 hari terakhir"
                    subtitle={`Total ${total} pesanan · rata-rata ${average} per hari`}
                    data={revenue}
                    unit="pesanan"
                />
                <section
                    aria-labelledby="action-title"
                    className="flex min-w-0 flex-col gap-3 rounded-lg bg-white p-5 lg:w-[420px] lg:shrink-0 lg:p-6"
                >
                    <h2
                        id="action-title"
                        className="font-heading text-lg font-semibold text-slate-900"
                    >
                        Perlu tindakan
                    </h2>
                    {alerts.map((alert) => {
                        const {
                            icon: Icon,
                            box,
                            text,
                        } = alertStyle[alert.tone];

                        return (
                            <div
                                key={alert.title}
                                className={cn(
                                    'flex items-center gap-3 rounded-md p-3.5',
                                    box,
                                )}
                            >
                                <Icon
                                    className={cn('size-5 shrink-0', text)}
                                    aria-hidden="true"
                                />
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <p
                                        className={cn(
                                            'text-sm font-semibold',
                                            text,
                                        )}
                                    >
                                        {alert.title}
                                    </p>
                                    <p className="text-[13px] text-slate-600">
                                        {alert.description}
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="h-11 shrink-0 border-slate-300 bg-white text-slate-900 hover:bg-slate-50 lg:h-9"
                                >
                                    {alert.action}
                                </Button>
                            </div>
                        );
                    })}
                </section>
            </div>

            <OrdersTable orders={orders} />
        </DashboardLayout>
    );
}

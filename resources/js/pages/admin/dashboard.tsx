import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CreditCard, IdCard, UserRoundX } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import OrdersTable from '@/components/rawela/admin/orders-table';
import RevenueChart from '@/components/rawela/admin/revenue-chart';
import StatCard from '@/components/rawela/admin/stat-card';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin-layout';
import { jadwal as bookingJadwal } from '@/routes/booking';
import { keuangan, pesanan, tenagaMedis } from '@/routes/admin';
import { cn } from '@/lib/utils';
import type { AdminAlert, AdminStat, ChartBar, Order } from '@/types/rawela';

type Props = {
    dateLine: string;
    stats: AdminStat[];
    revenue: ChartBar[];
    alerts: AdminAlert[];
    orders: Order[];
};

const alertStyle: Record<
    AdminAlert['tone'],
    { icon: LucideIcon; box: string; text: string; href: string }
> = {
    warning: {
        icon: UserRoundX,
        box: 'bg-warning-bg',
        text: 'text-warning',
        href: pesanan().url,
    },
    danger: {
        icon: CreditCard,
        box: 'bg-danger-bg',
        text: 'text-danger',
        href: keuangan().url,
    },
    info: {
        icon: IdCard,
        box: 'bg-info-bg',
        text: 'text-info',
        href: tenagaMedis().url,
    },
};

export default function AdminDashboard({
    dateLine,
    stats,
    revenue,
    alerts,
    orders,
}: Props) {
    const total = revenue.reduce((sum, bar) => sum + bar.amount, 0);
    const average = revenue.length ? Math.round(total / revenue.length) : 0;

    return (
        <AdminLayout
            title="Ringkasan operasional"
            subtitle={dateLine}
            actions={
                <Button asChild>
                    <Link href={bookingJadwal().url}>
                        Buat pesanan
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            }
            active="ringkasan"
        >
            <Head title="Dashboard admin" />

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
                            href,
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
                                    <p className="text-caption text-slate-600">
                                        {alert.description}
                                    </p>
                                </div>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="h-11 shrink-0 border-slate-300 bg-white text-slate-900 hover:bg-slate-50 lg:h-9"
                                >
                                    <Link href={href}>{alert.action}</Link>
                                </Button>
                            </div>
                        );
                    })}
                </section>
            </div>

            <OrdersTable orders={orders} />
        </AdminLayout>
    );
}

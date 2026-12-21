import { Activity, ArrowDown, ArrowUp, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AdminStat } from '@/types/rawela';

// Nama ikon dari data demo → komponen lucide; nama tak dikenal jatuh ke TrendingUp.
const icons: Record<string, LucideIcon> = {
    'arrow-up': ArrowUp,
    'arrow-down': ArrowDown,
    activity: Activity,
};

export default function StatCard({ stat }: { stat: AdminStat }) {
    const Icon = icons[stat.icon] ?? TrendingUp;

    return (
        <div className="flex min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6">
            <span className="text-sm text-slate-600">{stat.label}</span>
            <span className="font-heading text-heading-lg leading-tight font-bold text-slate-900">
                {stat.value}
            </span>
            <span
                className={cn(
                    'inline-flex h-[26px] w-fit items-center gap-1 rounded-full px-2 text-caption font-semibold',
                    stat.trend === 'up'
                        ? 'bg-success-bg text-success'
                        : 'bg-danger-bg text-danger',
                )}
            >
                <Icon className="size-3.5" aria-hidden="true" />
                {stat.delta}
            </span>
        </div>
    );
}

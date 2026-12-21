import { barHeights } from '@/lib/chart';
import { cn } from '@/lib/utils';
import type { ChartBar } from '@/types/rawela';

/** Grafik batang CSS; batang terakhir (hari ini) disorot. `unit` dibaca pembaca layar: "Rab 16: 38 pesanan". */
export default function RevenueChart({
    title,
    subtitle,
    data,
    unit,
    format = String,
}: {
    title: string;
    subtitle: string;
    data: ChartBar[];
    unit: string;
    /** Format nilai batang (default angka apa adanya). */
    format?: (amount: number) => string;
}) {
    const heights = barHeights(data.map((d) => d.amount));

    return (
        <section
            aria-labelledby="chart-title"
            className="flex min-w-0 flex-1 flex-col gap-5 rounded-lg bg-white p-5 lg:p-6"
        >
            <div className="flex flex-col gap-0.5">
                <h2
                    id="chart-title"
                    className="font-heading text-lg font-semibold text-slate-900"
                >
                    {title}
                </h2>
                <p className="text-sm text-slate-600">{subtitle}</p>
            </div>
            <ul className="flex items-end gap-2 px-1 sm:gap-4">
                {data.map((bar, i) => {
                    const last = i === data.length - 1;

                    return (
                        <li
                            key={bar.label}
                            className="flex min-w-0 flex-1 flex-col items-center gap-2"
                        >
                            <span className="sr-only">
                                {`${bar.label}: ${format(bar.amount)} ${unit}`.trim()}
                            </span>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'text-caption font-semibold',
                                    last
                                        ? 'text-primary-800'
                                        : 'text-slate-600',
                                )}
                            >
                                {format(bar.amount)}
                            </span>
                            <div
                                aria-hidden="true"
                                className="flex h-[153px] w-full items-end"
                            >
                                <div
                                    style={{ height: `${heights[i]}%` }}
                                    className={cn(
                                        'bar-grow w-full rounded-t-sm',
                                        last
                                            ? 'bg-primary-800'
                                            : 'bg-primary-200',
                                    )}
                                />
                            </div>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'text-center text-caption',
                                    last
                                        ? 'font-semibold text-slate-900'
                                        : 'text-slate-600',
                                )}
                            >
                                {bar.label}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

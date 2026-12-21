import { Navigation } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TrackingStep } from '@/types/rawela';

const stateText: Record<TrackingStep['state'], string> = {
    done: 'selesai',
    current: 'sedang berlangsung',
    upcoming: 'berikutnya',
};

/** Timeline vertikal (pen "Order Timeline"); step `current` memuat chip ETA di `time`. */
export default function TrackingTimeline({
    steps,
    className,
}: {
    steps: TrackingStep[];
    className?: string;
}) {
    return (
        <section
            aria-labelledby="tracking-timeline-title"
            className={cn(
                'rounded-lg border border-slate-200 bg-white p-5 lg:p-6',
                className,
            )}
        >
            <h2
                id="tracking-timeline-title"
                className="font-heading text-lg font-semibold text-slate-900"
            >
                Status kunjungan
            </h2>
            <ol className="flex flex-col pt-4">
                {steps.map((step, i) => {
                    const last = i === steps.length - 1;
                    const upcoming = step.state === 'upcoming';

                    return (
                        <li
                            key={step.label}
                            aria-current={
                                step.state === 'current' ? 'step' : undefined
                            }
                            className="flex gap-3.5"
                        >
                            <div
                                aria-hidden="true"
                                className="flex w-5 shrink-0 flex-col items-center"
                            >
                                <div className="flex h-[22px] w-5 items-center justify-center">
                                    <span
                                        className={cn(
                                            'rounded-full',
                                            step.state === 'done' &&
                                                'size-3.5 bg-primary-800',
                                            step.state === 'current' &&
                                                'size-5 bg-primary-800 ring-4 ring-primary-100',
                                            upcoming &&
                                                'size-3.5 border-2 border-slate-300 bg-white',
                                        )}
                                    />
                                </div>
                                {!last && (
                                    <span
                                        className={cn(
                                            'w-0.5 flex-1',
                                            step.state === 'done'
                                                ? 'bg-primary-800'
                                                : 'border-l-2 border-dashed border-slate-300',
                                        )}
                                    />
                                )}
                            </div>
                            <div
                                className={cn(
                                    'flex min-w-0 flex-1 flex-col items-start gap-1.5',
                                    !last && 'pb-6',
                                )}
                            >
                                <p
                                    className={cn(
                                        'font-semibold',
                                        upcoming
                                            ? 'text-slate-500'
                                            : 'text-slate-900',
                                    )}
                                >
                                    {step.label}
                                    <span className="sr-only">
                                        {' '}
                                        ({stateText[step.state]})
                                    </span>
                                </p>
                                <p
                                    className={cn(
                                        'text-sm',
                                        upcoming
                                            ? 'text-slate-500'
                                            : 'text-slate-600',
                                    )}
                                >
                                    {step.description}
                                </p>
                                {step.state === 'current' && step.time && (
                                    <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-info-bg px-2.5 text-caption font-semibold text-info">
                                        <Navigation
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        {step.time}
                                    </span>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

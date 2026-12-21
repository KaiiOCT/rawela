import { Check } from 'lucide-react';
import { Fragment } from 'react';
import { cn } from '@/lib/utils';

export const bookingSteps = [
    'Pilih layanan',
    'Data pasien',
    'Tenaga medis',
    'Jadwal',
    'Alamat',
    'Ringkasan',
    'Pembayaran',
] as const;

export default function BookingStepper({ step }: { step: number }) {
    return (
        <nav aria-label="Langkah pemesanan">
            <ol className="flex items-center gap-3">
                {bookingSteps.map((label, i) => {
                    const n = i + 1;
                    const state =
                        n < step ? 'done' : n === step ? 'active' : 'todo';

                    return (
                        <Fragment key={label}>
                            <li
                                aria-current={
                                    state === 'active' ? 'step' : undefined
                                }
                                className="flex items-center gap-2.5"
                            >
                                <span
                                    className={cn(
                                        'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200',
                                        state === 'todo'
                                            ? 'border border-slate-300 bg-white text-slate-500'
                                            : 'bg-primary-800 text-white',
                                        state === 'active' &&
                                            'ring-4 ring-primary-100',
                                    )}
                                >
                                    {state === 'done' ? (
                                        <Check
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        n
                                    )}
                                </span>
                                <span
                                    className={cn(
                                        'text-sm whitespace-nowrap',
                                        // Di bawah xl hanya langkah aktif yang menampilkan label.
                                        state !== 'active' && 'max-xl:sr-only',
                                        state === 'todo'
                                            ? 'font-medium text-slate-500'
                                            : state === 'active'
                                              ? 'font-heading font-bold text-slate-900'
                                              : 'font-semibold text-slate-900',
                                    )}
                                >
                                    {label}
                                    {state === 'done' && (
                                        <span className="sr-only">
                                            {' '}
                                            (selesai)
                                        </span>
                                    )}
                                </span>
                            </li>
                            {n < bookingSteps.length && (
                                <li
                                    aria-hidden="true"
                                    className={cn(
                                        'h-0.5 min-w-3 flex-1 rounded-full',
                                        n < step
                                            ? 'bg-primary-800'
                                            : 'bg-slate-300',
                                    )}
                                />
                            )}
                        </Fragment>
                    );
                })}
            </ol>
        </nav>
    );
}

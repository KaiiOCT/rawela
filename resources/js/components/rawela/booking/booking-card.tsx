import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Kartu bagian di halaman booking: judul h2, deskripsi opsional, lalu isi. */
export default function BookingCard({
    title,
    description,
    className,
    children,
}: {
    title: string;
    description?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <section
            className={cn(
                'flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-5 lg:p-7',
                className,
            )}
        >
            <div className="flex flex-col gap-1">
                <h2 className="font-heading text-lg font-semibold text-slate-900">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-slate-600">{description}</p>
                )}
            </div>
            {children}
        </section>
    );
}

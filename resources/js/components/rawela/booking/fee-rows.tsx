import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Fee } from '@/types/rawela';

/** Daftar biaya: amount null tampil `note` ("Gratis"), amount negatif (diskon) hijau dengan tanda minus. */
export default function FeeRows({
    fees,
    className,
}: {
    fees: Fee[];
    className?: string;
}) {
    return (
        <dl className={cn('flex flex-col gap-3', className)}>
            {fees.map((fee) => (
                <div
                    key={fee.label}
                    className="flex items-start justify-between gap-4 text-sm"
                >
                    <dt className="text-slate-600">{fee.label}</dt>
                    <dd
                        className={cn(
                            'text-right font-semibold',
                            fee.amount === null || fee.amount < 0
                                ? 'text-success'
                                : 'text-slate-900',
                        )}
                    >
                        {fee.amount === null
                            ? fee.note
                            : `${fee.amount < 0 ? '−' : ''}${formatRupiah(Math.abs(fee.amount))}`}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

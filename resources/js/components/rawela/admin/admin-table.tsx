import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Class sel isi tabel admin; tambah warna/perataan per kolom lewat `cn(td, …)`. */
export const td = 'px-4 text-sm';

const th = 'px-4 py-3 text-left text-caption font-semibold text-slate-600';

/** Kolom angka diberi `{ label, right: true }` agar rata kanan. */
export type AdminColumn = string | { label: string; right: true };

/**
 * Tabel admin: wadah scroll horizontal yang bisa difokus (keyboard bisa menggeser),
 * caption sr-only, dan baris header. `minWidth` = class lebar minimum tabel.
 */
export default function AdminTable({
    label,
    caption,
    columns,
    minWidth = 'min-w-[960px]',
    children,
}: {
    label: string;
    caption: string;
    columns: AdminColumn[];
    minWidth?: string;
    children: ReactNode;
}) {
    return (
        <div
            role="region"
            aria-label={label}
            tabIndex={0}
            className="overflow-x-auto rounded-b-lg focus-ring outline-none"
        >
            <table className={cn('w-full border-collapse', minWidth)}>
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-slate-50">
                    <tr>
                        {columns.map((c) =>
                            typeof c === 'string' ? (
                                <th key={c} scope="col" className={th}>
                                    {c}
                                </th>
                            ) : (
                                <th
                                    key={c.label}
                                    scope="col"
                                    className={cn(th, 'text-right')}
                                >
                                    {c.label}
                                </th>
                            ),
                        )}
                    </tr>
                </thead>
                <tbody>{children}</tbody>
            </table>
        </div>
    );
}

import { cn } from '@/lib/utils';

export type FilterOption<T> = { value: T; label: string; count?: number };

/** Tombol filter (aria-pressed): digeser horizontal di layar sempit, turun baris di desktop. */
export default function FilterTabs<T extends string | number>({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: FilterOption<T>[];
    value: T;
    onChange: (value: T) => void;
}) {
    return (
        <div
            role="group"
            aria-label={label}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 lg:flex-wrap lg:overflow-visible"
        >
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    aria-pressed={value === o.value}
                    onClick={() => onChange(o.value)}
                    className={cn(
                        'inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40',
                        value === o.value
                            ? 'border-primary-800 bg-primary-800 text-white'
                            : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
                    )}
                >
                    {o.label}
                    {o.count !== undefined && (
                        <span
                            className={
                                value === o.value
                                    ? 'text-white/80'
                                    : 'text-slate-600'
                            }
                        >
                            {o.count}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}

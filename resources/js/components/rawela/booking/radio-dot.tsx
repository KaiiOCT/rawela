import { cn } from '@/lib/utils';

/** Indikator radio dekoratif di kartu pilihan (input aslinya ada di OptionCard). */
export default function RadioDot({ selected }: { selected: boolean }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                'flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150',
                selected ? 'border-primary-800' : 'border-slate-400',
            )}
        >
            <span
                className={cn(
                    'size-2.5 rounded-full bg-primary-800 transition-transform duration-150 ease-out motion-reduce:transition-none',
                    selected ? 'scale-100' : 'scale-0',
                )}
            />
        </span>
    );
}

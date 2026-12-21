import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Kartu pilihan berbasis radio sungguhan: input disembunyikan secara visual (sr-only, bukan display:none)
 * sehingga panah menggeser pilihan dalam satu grup `name` dan Spasi memilih.
 */
export default function OptionCard({
    name,
    value,
    checked,
    onChange,
    disabled = false,
    className,
    checkedClassName = 'border-primary-800 bg-primary-50',
    idleClassName = 'border-slate-300 bg-white hover:border-slate-400',
    disabledClassName = 'border-transparent bg-slate-100 text-slate-400',
    children,
}: {
    name: string;
    value: string;
    checked: boolean;
    onChange: (value: string) => void;
    disabled?: boolean;
    className?: string;
    checkedClassName?: string;
    idleClassName?: string;
    disabledClassName?: string;
    children: ReactNode;
}) {
    return (
        <label
            aria-disabled={disabled || undefined}
            className={cn(
                'relative block cursor-pointer border transition-[color,background-color,border-color,box-shadow] duration-150 ease-out has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blue-500/40',
                disabled
                    ? cn('cursor-not-allowed', disabledClassName)
                    : checked
                      ? checkedClassName
                      : idleClassName,
                className,
            )}
        >
            <input
                type="radio"
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                onChange={() => onChange(value)}
                className="sr-only"
            />
            {children}
        </label>
    );
}

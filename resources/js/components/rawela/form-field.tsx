import type { ReactNode } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

/** Label + kontrol + teks bantu / pesan galat (galat menggantikan teks bantu). */
export default function FormField({
    id,
    label,
    required,
    helper,
    error,
    className,
    children,
}: {
    id: string;
    label: string;
    required?: boolean;
    helper?: string;
    error?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={cn('flex flex-col gap-2', className)}>
            <Label htmlFor={id}>
                {label}
                {required && (
                    <span className="text-danger" aria-hidden>
                        {' '}
                        *
                    </span>
                )}
            </Label>
            {children}
            {error ? (
                <InputError id={`${id}-error`} message={error} />
            ) : (
                helper && <p className="text-[13px] text-slate-500">{helper}</p>
            )}
        </div>
    );
}

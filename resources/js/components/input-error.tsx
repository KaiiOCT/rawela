import { CircleAlert } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function InputError({
    message,
    className = '',
    ...props
}: HTMLAttributes<HTMLParagraphElement> & { message?: string }) {
    return message ? (
        <p
            role="alert"
            {...props}
            className={cn(
                'flex animate-in items-center gap-1.5 text-[13px] font-medium text-danger duration-200 fade-in',
                className,
            )}
        >
            <CircleAlert className="size-4 shrink-0" aria-hidden />
            {message}
        </p>
    ) : null;
}

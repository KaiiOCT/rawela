import { CircleAlert } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function InputError({
    message,
    className = '',
    ...props
}: HTMLAttributes<HTMLParagraphElement> & { message?: string }) {
    // Tanpa role="alert" bawaan: form Rawela memindahkan fokus + aria-describedby (atau live region).
    // Form kit yang tidak mengelola fokus mengoper role="alert" sendiri.
    return message ? (
        <p
            {...props}
            className={cn(
                'flex animate-in items-center gap-1.5 text-caption font-medium text-danger duration-200 fade-in',
                className,
            )}
        >
            <CircleAlert className="size-4 shrink-0" aria-hidden />
            {message}
        </p>
    ) : null;
}

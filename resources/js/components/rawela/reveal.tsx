import { useEffect, useRef, useState } from 'react';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function Reveal({
    as: Tag = 'div',
    delay = 0,
    className,
    children,
}: {
    as?: ElementType;
    delay?: number;
    className?: string;
    children: ReactNode;
}) {
    const ref = useRef<HTMLElement>(null);
    const [shown, setShown] = useState(
        () =>
            typeof window === 'undefined' ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );

    useEffect(() => {
        if (shown || !ref.current) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    io.disconnect();
                }
            },
            { threshold: 0.1 },
        );
        io.observe(ref.current);

        return () => io.disconnect();
    }, [shown]);

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
            className={cn(
                'transition-[opacity,transform] duration-500 ease-out-soft motion-reduce:transition-none',
                shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                className,
            )}
        >
            {children}
        </Tag>
    );
}

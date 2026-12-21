import { useEffect, useRef, useState } from 'react';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Fade-in saat bagian masuk layar. Render awal selalu tampil (server dan klien sama, tanpa JS tetap terlihat);
 * setelah mount, hanya bagian yang masih di bawah layar yang disembunyikan lalu dimunculkan saat terlihat.
 */
export default function Reveal({
    as: Tag = 'div',
    className,
    children,
}: {
    as?: ElementType;
    className?: string;
    children: ReactNode;
}) {
    const ref = useRef<HTMLElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const el = ref.current;

        if (
            !el ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            el.getBoundingClientRect().top < window.innerHeight
        ) {
            return;
        }

        setHidden(true);
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHidden(false);
                    io.disconnect();
                }
            },
            { threshold: 0.1 },
        );
        io.observe(el);

        return () => io.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={cn(
                'transition-[opacity,transform] duration-500 ease-out-soft motion-reduce:transition-none',
                hidden
                    ? 'translate-y-3 opacity-0'
                    : 'translate-y-0 opacity-100',
                className,
            )}
        >
            {children}
        </Tag>
    );
}

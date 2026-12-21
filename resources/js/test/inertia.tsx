// Test komponen halaman ada di folder ini, bukan di pages/ (glob halaman Inertia akan ikut mem-bundle-nya).
// Pengganti @inertiajs/react untuk test komponen (jsdom): Link jadi <a>, router.visit bisa diperiksa.
import type { ReactNode } from 'react';
import { vi } from 'vite-plus/test';

// Radix Checkbox mengukur dirinya dengan ResizeObserver, yang tidak ada di jsdom.
globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
};

export const router = { visit: vi.fn() };

export function Head() {
    return null;
}

export function Link({
    href,
    children,
    className,
    ...rest
}: {
    href: string;
    children?: ReactNode;
    className?: string;
    'aria-label'?: string;
    'aria-current'?: 'page';
}) {
    return (
        <a
            href={href}
            className={className}
            aria-label={rest['aria-label']}
            aria-current={rest['aria-current']}
        >
            {children}
        </a>
    );
}

export function usePage() {
    return {
        props: {
            auth: {
                user: { name: 'Dewi Wulandari', email: 'dewi@rawela.test' },
            },
        },
        url: '/',
    };
}

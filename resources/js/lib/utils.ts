import type { InertiaLinkProps } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Token kustom dari app.css; tanpa ini twMerge menganggap `text-caption` warna teks dan membuang `text-slate-600`.
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: [
                'caption',
                'body-sm',
                'body-lg',
                'title',
                'heading-sm',
                'heading',
                'heading-lg',
                'display-sm',
                'display',
            ],
            container: ['site', 'app'],
            spacing: ['page-x'],
        },
    },
});

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

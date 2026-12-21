import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Tautan lompat ke `<main id="konten">`; hanya terlihat saat mendapat fokus keyboard. */
export default function SkipLink() {
    return (
        <a
            href="#konten"
            className={cn(
                buttonVariants(),
                'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:h-11 focus:px-5',
            )}
        >
            Langsung ke konten
        </a>
    );
}

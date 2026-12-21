import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Lima bintang rating (terisi = `rating` dibulatkan). Ukuran lewat `className` (mis. "size-[18px]").
 * Tanpa `label` bintang dekoratif (angka rating ditulis di sebelahnya); dengan `label` dibacakan "N dari 5 bintang".
 */
export default function Stars({
    rating,
    label,
    className = 'size-4',
}: {
    rating: number;
    label?: boolean;
    className?: string;
}) {
    const filled = Math.round(rating);

    return (
        <span
            className="inline-flex items-center gap-0.5"
            aria-hidden={label ? undefined : true}
        >
            {label && <span className="sr-only">{filled} dari 5 bintang</span>}
            {[1, 2, 3, 4, 5].map((i) => (
                <Star
                    key={i}
                    aria-hidden="true"
                    className={cn(
                        className,
                        i <= filled
                            ? 'fill-rating text-rating'
                            : 'text-slate-300',
                    )}
                />
            ))}
        </span>
    );
}

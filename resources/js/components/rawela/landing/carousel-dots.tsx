import { cn } from '@/lib/utils';

/** Titik penanda carousel mobile (dekoratif; daftarnya sendiri bisa digeser/difokus). */
export default function CarouselDots({
    count,
    active,
}: {
    count: number;
    active: number;
}) {
    return (
        <div
            className="flex justify-center gap-1.5 md:hidden"
            aria-hidden="true"
        >
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className={cn(
                        'h-2 rounded-full transition-[width,background-color] duration-200 ease-out',
                        i === active
                            ? 'w-5 bg-primary-800'
                            : 'w-2 bg-slate-300',
                    )}
                />
            ))}
        </div>
    );
}

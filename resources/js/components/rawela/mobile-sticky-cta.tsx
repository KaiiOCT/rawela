import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';

export default function MobileStickyCta({
    href,
    label,
    price,
    caption = 'Mulai dari',
}: {
    href: string;
    label: string;
    price?: number;
    caption?: string;
}) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col gap-2 border-t border-slate-200 bg-white px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-lg md:hidden">
            {price !== undefined && (
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-600">{caption}</span>
                    <span className="font-heading text-lg font-bold text-primary-800">
                        {formatRupiah(price)}
                    </span>
                </div>
            )}
            <Button asChild size="lg" className="w-full">
                <Link href={href}>
                    {label}
                    <ArrowRight aria-hidden="true" />
                </Link>
            </Button>
        </div>
    );
}

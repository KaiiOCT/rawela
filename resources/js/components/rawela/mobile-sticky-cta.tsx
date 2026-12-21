import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';

export default function MobileStickyCta({
    href,
    label,
    price,
}: {
    href: string;
    label: string;
    price?: number;
}) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 pt-3 pb-5 md:hidden">
            {price !== undefined && (
                <div className="flex flex-col">
                    <span className="text-sm text-slate-600">Mulai dari</span>
                    <span className="font-heading text-lg font-bold text-primary-800">
                        {formatRupiah(price)}
                    </span>
                </div>
            )}
            <Button asChild className={price === undefined ? 'w-full' : ''}>
                <Link href={href}>{label}</Link>
            </Button>
        </div>
    );
}

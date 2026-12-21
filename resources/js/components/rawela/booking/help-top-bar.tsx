import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { Headset } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { HELP_NUMBER } from '@/lib/contact';

/** Bar atas desktop booking & tracking: logo, nomor bantuan, satu tombol keluar alur. */
export default function HelpTopBar({
    actionLabel,
    actionHref,
}: {
    actionLabel: string;
    actionHref: string;
}) {
    return (
        <header className="hidden border-b border-slate-200 bg-white lg:block">
            <div className="mx-auto flex max-w-app items-center justify-between px-12 py-[18px] xl:px-page-x">
                <Link
                    href={home().url}
                    className="flex items-center gap-1"
                    aria-label="Rawela, ke beranda"
                >
                    <AppLogo />
                </Link>
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2 text-sm text-slate-600">
                        <Headset className="size-[18px]" aria-hidden="true" />
                        Butuh bantuan? {HELP_NUMBER}
                    </span>
                    <Button asChild variant="outline" size="sm">
                        <Link href={actionHref}>{actionLabel}</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}

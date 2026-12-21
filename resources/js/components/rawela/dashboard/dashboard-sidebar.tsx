import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import SidebarItem from '@/components/rawela/dashboard/sidebar-item';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import type { NavItem } from '@/types/rawela';

export default function DashboardSidebar({
    nav,
    user,
    badge,
    showHelp = true,
    navLabel = 'Menu akun',
    onNavigate,
}: {
    nav: NavItem[];
    user: { name: string; subtitle: string };
    badge?: string;
    showHelp?: boolean;
    navLabel?: string;
    onNavigate?: () => void;
}) {
    const getInitials = useInitials();

    return (
        <div className="flex h-full flex-col gap-6 overflow-y-auto bg-white p-6">
            <div className="flex items-center gap-2.5">
                <Link
                    href={home().url}
                    aria-label="Rawela, ke beranda"
                    className="flex items-center gap-1 rounded-sm outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
                >
                    <AppLogo />
                </Link>
                {badge && (
                    <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-800">
                        {badge}
                    </span>
                )}
            </div>

            <nav aria-label={navLabel} className="flex flex-col gap-1">
                {nav.map((item) => (
                    <SidebarItem
                        key={item.label}
                        item={item}
                        onNavigate={onNavigate}
                    />
                ))}
            </nav>

            <div className="flex-1" />

            {showHelp && (
                <div className="flex flex-col gap-3 rounded-lg bg-primary-50 p-5">
                    <p className="font-heading text-[15px] font-semibold text-slate-900">
                        Butuh bantuan?
                    </p>
                    <p className="text-[13px] text-slate-600">
                        Admin siap setiap hari 07.00–21.00.
                    </p>
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="self-start"
                    >
                        {/* Belum ada nomor WhatsApp di desain: tampil sebagai label tombol, sama seperti landing. */}
                        <span>Chat WhatsApp</span>
                    </Button>
                </div>
            )}

            <div className="flex items-center gap-3 p-4">
                <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-800"
                >
                    {getInitials(user.name)}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-sm font-semibold text-slate-900">
                        {user.name}
                    </span>
                    <span className="truncate text-[13px] text-slate-600">
                        {user.subtitle}
                    </span>
                </div>
            </div>
        </div>
    );
}

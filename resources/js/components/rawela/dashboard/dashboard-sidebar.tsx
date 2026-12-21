import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import SidebarItem from '@/components/rawela/dashboard/sidebar-item';
import { Button } from '@/components/ui/button';
import { WHATSAPP_URL } from '@/lib/contact';
import { useInitials } from '@/hooks/use-initials';
import type { DashboardUser, NavItem } from '@/types/rawela';

/** Aksi "Keluar": admin memakai POST /logout, dashboard demo cukup link biasa. */
export type LogoutAction = { href: string; method?: 'post' };

export default function DashboardSidebar({
    nav,
    user,
    badge,
    showHelp = true,
    navLabel = 'Menu akun',
    logout,
    onNavigate,
}: {
    nav: NavItem[];
    user: DashboardUser;
    badge?: string;
    showHelp?: boolean;
    navLabel?: string;
    logout?: LogoutAction;
    onNavigate?: () => void;
}) {
    const getInitials = useInitials();

    return (
        <div className="flex h-full flex-col gap-6 overflow-y-auto bg-white p-6">
            <div className="flex items-center gap-2.5">
                <Link
                    href={home().url}
                    aria-label="Rawela, ke beranda"
                    className="flex items-center gap-1 rounded-sm focus-ring outline-none"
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
                    <p className="font-heading text-body-sm font-semibold text-slate-900">
                        Butuh bantuan?
                    </p>
                    <p className="text-caption text-slate-600">
                        Admin siap setiap hari 07.00–21.00.
                    </p>
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="self-start"
                    >
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat WhatsApp (tab baru)"
                        >
                            Chat WhatsApp
                        </a>
                    </Button>
                </div>
            )}

            <div className="flex items-center gap-3 p-4">
                <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 font-heading text-sm font-bold text-primary-800"
                >
                    {getInitials(user.name)}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-sm font-semibold text-slate-900">
                        {user.name}
                    </span>
                    <span className="truncate text-caption text-slate-600">
                        {user.subtitle}
                    </span>
                </div>
            </div>

            {logout && (
                <Link
                    href={logout.href}
                    method={logout.method}
                    as={logout.method ? 'button' : undefined}
                    className="-mt-4 flex h-11 w-full items-center gap-3 rounded-md px-3 text-body-sm font-medium text-slate-600 focus-ring transition-colors duration-200 ease-out outline-none hover:bg-slate-100 hover:text-slate-900"
                >
                    <LogOut className="size-5 shrink-0" aria-hidden="true" />
                    Keluar
                </Link>
            )}
        </div>
    );
}

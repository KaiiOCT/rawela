import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import DashboardSidebar from '@/components/rawela/dashboard/dashboard-sidebar';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useInitials } from '@/hooks/use-initials';
import type { NavItem } from '@/types/rawela';

/**
 * Kerangka dashboard (akun pengguna, dipakai ulang admin): sidebar 280px di desktop,
 * Sheet kiri dengan isi sama di bawah lg. `greeting` = sapaan di header mobile, `badge` = label di samping logo.
 */
export default function DashboardLayout({
    nav,
    user,
    badge,
    greeting,
    title,
    showHelp,
    mobileTabs,
    headerAction,
    navLabel = 'Menu akun',
    tabsLabel = 'Menu utama',
    sidebarLabel = 'Navigasi samping',
    children,
}: {
    nav: NavItem[];
    user: { name: string; subtitle: string };
    badge?: string;
    greeting?: string;
    title?: string; // judul h1 header mobile; bila ada, avatar & sapaan tidak ditampilkan (halaman memakai h1 desktop sendiri)
    showHelp?: boolean;
    mobileTabs?: NavItem[];
    headerAction?: ReactNode; // aksi di kanan header mobile (mis. tombol notifikasi)
    navLabel?: string;
    tabsLabel?: string;
    sidebarLabel?: string;
    children: ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const getInitials = useInitials();
    const sidebar = (
        <DashboardSidebar
            nav={nav}
            user={user}
            badge={badge}
            showHelp={showHelp}
            navLabel={navLabel}
            onNavigate={() => setOpen(false)}
        />
    );

    return (
        <div className="flex min-h-screen bg-slate-50">
            <aside
                aria-label={sidebarLabel}
                className="sticky top-0 hidden h-screen w-[280px] shrink-0 border-r border-slate-200 lg:block"
            >
                {sidebar}
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex items-center gap-2 bg-white px-3 py-3 lg:hidden">
                    {!mobileTabs && (
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <button
                                    type="button"
                                    aria-label="Buka menu"
                                    className="flex size-11 shrink-0 items-center justify-center rounded-full text-slate-900 transition-colors duration-200 ease-out outline-none hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40"
                                >
                                    <Menu
                                        className="size-6"
                                        aria-hidden="true"
                                    />
                                </button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="w-[280px] max-w-[85vw] gap-0 p-0 sm:max-w-[280px] [&>button]:top-2 [&>button]:right-2 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center"
                            >
                                <SheetTitle className="sr-only">
                                    {navLabel}
                                </SheetTitle>
                                <SheetDescription className="sr-only">
                                    Navigasi dashboard
                                </SheetDescription>
                                {sidebar}
                            </SheetContent>
                        </Sheet>
                    )}
                    {title ? (
                        <h1 className="min-w-0 flex-1 truncate font-heading text-lg leading-tight font-bold text-slate-900">
                            {title}
                        </h1>
                    ) : (
                        <>
                            <span
                                aria-hidden="true"
                                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[15px] font-bold text-primary-800"
                            >
                                {getInitials(user.name)}
                            </span>
                            <div className="flex min-w-0 flex-1 flex-col">
                                {greeting && (
                                    <span className="text-[13px] text-slate-600">
                                        {greeting}
                                    </span>
                                )}
                                <h1 className="truncate font-heading text-lg leading-tight font-bold text-slate-900">
                                    {user.name}
                                </h1>
                            </div>
                        </>
                    )}
                    {headerAction}
                </header>

                <main
                    className={cn(
                        'mx-auto flex w-full max-w-[1160px] min-w-0 flex-1 flex-col gap-6 px-5 pt-5 pb-10 lg:gap-7 lg:p-10',
                        mobileTabs && 'pb-28 lg:pb-10',
                    )}
                >
                    {children}
                </main>
                {mobileTabs && (
                    <nav
                        aria-label={tabsLabel}
                        className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
                    >
                        {mobileTabs.map(
                            ({ label, icon: Icon, href, active }) => {
                                const cls = cn(
                                    'flex min-h-11 flex-1 flex-col items-center justify-center gap-1 rounded-md py-1.5 text-xs outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40',
                                    active
                                        ? 'font-semibold text-primary-800'
                                        : 'font-medium text-slate-600',
                                );
                                const inner = (
                                    <>
                                        <Icon
                                            className={cn(
                                                'size-6',
                                                active
                                                    ? 'text-primary-800'
                                                    : 'text-slate-500',
                                            )}
                                            aria-hidden="true"
                                        />
                                        {label}
                                    </>
                                );

                                return href ? (
                                    <Link
                                        key={label}
                                        href={href}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={cls}
                                    >
                                        {inner}
                                    </Link>
                                ) : (
                                    <span
                                        key={label}
                                        aria-disabled="true"
                                        className={cn(cls, 'cursor-default')}
                                    >
                                        {inner}
                                    </span>
                                );
                            },
                        )}
                    </nav>
                )}
            </div>
        </div>
    );
}

import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import AdminLayout from '@/layouts/admin-layout';
import { cn } from '@/lib/utils';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';

const tabs = [
    { label: 'Profil', href: edit().url },
    { label: 'Keamanan', href: editSecurity().url },
];

export const settingsCard =
    'space-y-6 rounded-lg border border-slate-200 bg-white p-5 lg:p-6';

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <AdminLayout
            title="Pengaturan"
            subtitle="Kelola profil dan keamanan akun Anda."
            active="pengaturan"
        >
            <nav aria-label="Pengaturan" className="flex gap-2">
                {tabs.map((t) => {
                    const current = isCurrentOrParentUrl(t.href);

                    return (
                        <Link
                            key={t.href}
                            href={t.href}
                            aria-current={current ? 'page' : undefined}
                            className={cn(
                                'flex h-11 items-center rounded-full px-5 text-sm font-semibold focus-ring transition-colors duration-200 outline-none',
                                current
                                    ? 'bg-primary-800 text-white'
                                    : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
                            )}
                        >
                            {t.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="flex max-w-2xl flex-col gap-6">{children}</div>
        </AdminLayout>
    );
}

import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/rawela';

const base =
    'flex h-11 w-full items-center gap-3 rounded-md px-3 text-[15px] transition-colors duration-200 ease-out outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40';

export default function SidebarItem({
    item,
    onNavigate,
}: {
    item: NavItem;
    onNavigate?: () => void;
}) {
    const { label, icon: Icon, href, active, badge } = item;

    const content = (
        <>
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span className="flex-1 truncate text-left">{label}</span>
            {badge && (
                <span
                    className={cn(
                        'flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-2 text-[13px] font-semibold',
                        active
                            ? 'bg-primary-800 text-white'
                            : 'bg-slate-100 text-slate-600',
                    )}
                >
                    {badge}
                </span>
            )}
        </>
    );

    const tone = active
        ? 'bg-primary-50 font-semibold text-primary-800'
        : 'font-medium text-slate-600';

    if (!href) {
        return (
            <span
                aria-disabled="true"
                className={cn(base, tone, 'cursor-default')}
            >
                {content}
            </span>
        );
    }

    return (
        <Link
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
                base,
                tone,
                !active && 'hover:bg-slate-100 hover:text-slate-900',
            )}
        >
            {content}
        </Link>
    );
}

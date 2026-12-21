import { CalendarCheck, Check, Navigation, Stethoscope, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { VisitStatus } from '@/types/rawela';

type Tone = 'info' | 'success' | 'danger' | 'default';

// Label dan ikon mengikuti komponen "Status Badge" di pen; in_progress memakai gaya solid primary-800.
const map: Record<
    VisitStatus,
    { label: string; tone: Tone; icon: LucideIcon }
> = {
    scheduled: { label: 'Terjadwal', tone: 'info', icon: CalendarCheck },
    on_the_way: { label: 'Dalam perjalanan', tone: 'info', icon: Navigation },
    in_progress: {
        label: 'Sedang berlangsung',
        tone: 'default',
        icon: Stethoscope,
    },
    done: { label: 'Selesai', tone: 'success', icon: Check },
    cancelled: { label: 'Dibatalkan', tone: 'danger', icon: X },
};

export default function VisitStatusBadge({
    status,
    className,
}: {
    status: VisitStatus;
    className?: string;
}) {
    const { label, tone, icon: Icon } = map[status];

    return (
        <Badge variant={tone} className={cn(className)}>
            <Icon aria-hidden="true" />
            {label}
        </Badge>
    );
}

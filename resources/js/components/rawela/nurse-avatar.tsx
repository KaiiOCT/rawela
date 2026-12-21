import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { nurseInitials } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Nurse } from '@/types/rawela';

/** Foto tenaga medis; inisial (tanpa gelar) bila belum ada foto. Ukuran lewat className. */
export default function NurseAvatar({
    nurse,
    className,
}: {
    nurse: Pick<Nurse, 'name' | 'photo'>;
    className?: string;
}) {
    return (
        <Avatar aria-hidden="true" className={cn('size-12', className)}>
            {nurse.photo && <AvatarImage src={nurse.photo} alt="" />}
            <AvatarFallback className="bg-primary-100 font-heading font-bold text-primary-800">
                {nurseInitials(nurse.name)}
            </AvatarFallback>
        </Avatar>
    );
}

import { cn } from '@/lib/utils';

export default function SectionHeading({
    eyebrow,
    title,
    description,
    className,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    className?: string;
}) {
    return (
        <div className={cn('flex flex-col gap-2 md:gap-3', className)}>
            {eyebrow && (
                <span className="text-xs font-semibold tracking-[1px] text-primary-700 uppercase">
                    {eyebrow}
                </span>
            )}
            <h2 className="font-heading text-heading-sm leading-[1.25] font-bold text-slate-900 md:text-4xl md:leading-[1.2]">
                {title}
            </h2>
            {description && (
                <p className="max-w-2xl leading-[1.55] text-slate-600 md:text-body-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

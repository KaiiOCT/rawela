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
        <div className={cn('flex flex-col gap-3', className)}>
            {eyebrow && (
                <span className="text-sm font-semibold tracking-wide text-primary-800 uppercase">
                    {eyebrow}
                </span>
            )}
            <h2 className="font-heading text-2xl font-bold text-slate-900 md:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="max-w-2xl text-slate-600 md:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

export default function Heading({
    title,
    description,
}: {
    title: string;
    description?: string;
}) {
    return (
        <header>
            <h2 className="mb-0.5 font-heading text-lg font-semibold text-slate-900">
                {title}
            </h2>
            {description && (
                <p className="text-sm text-slate-600">{description}</p>
            )}
        </header>
    );
}

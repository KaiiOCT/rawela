import { Search } from 'lucide-react';

export default function SearchBox({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="flex h-12 w-full items-center gap-2.5 rounded-md border border-slate-300 bg-white px-4 focus-within:ring-4 focus-within:ring-blue-500/40 sm:max-w-[360px]">
            <Search
                className="size-5 shrink-0 text-slate-500"
                aria-hidden="true"
            />
            <span className="sr-only">{label}</span>
            <input
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={label}
                className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
            />
        </label>
    );
}

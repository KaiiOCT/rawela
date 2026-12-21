import { Button } from '@/components/ui/button';

export default function EmptyState({
    message,
    onReset,
}: {
    message: string;
    onReset: () => void;
}) {
    return (
        <div
            role="status"
            className="flex flex-col items-center gap-3 border-t border-slate-200 px-5 py-12 text-center"
        >
            <p className="font-semibold text-slate-900">{message}</p>
            <Button
                type="button"
                variant="outline"
                onClick={onReset}
                className="h-11 border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
            >
                Hapus filter
            </Button>
        </div>
    );
}

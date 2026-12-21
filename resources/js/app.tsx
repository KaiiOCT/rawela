import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Layout dipasang per halaman (`Page.layout`) supaya kodenya ikut chunk halaman, bukan entry.
void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    strictMode: true,
    withApp(app) {
        return (
            <>
                {app}
                <Toaster />
            </>
        );
    },
    progress: {
        // Progress Inertia menyisipkan warna ke CSS, jadi token --primary bisa dipakai langsung.
        color: 'var(--primary)',
    },
});

import { jadwal } from '@/routes/booking';
import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import MobileStickyCta from '@/components/rawela/mobile-sticky-cta';
import SiteFooter from '@/components/rawela/site-footer';
import SiteHeader from '@/components/rawela/site-header';
import SkipLink from '@/components/rawela/skip-link';
import type { Service } from '@/types/rawela';

export default function SiteLayout({ children }: { children: ReactNode }) {
    // Landing mengirim `services`; sticky CTA lalu menampilkan layanan pertama + harganya seperti frame mobile.
    const first = usePage<{ services?: Service[] }>().props.services?.[0];

    return (
        <div className="flex min-h-screen flex-col bg-page pb-32 md:pb-0">
            <SkipLink />
            <SiteHeader />
            <main id="konten" tabIndex={-1} className="flex-1 outline-none">
                {children}
            </main>
            <SiteFooter />
            {first ? (
                <MobileStickyCta
                    href={jadwal().url}
                    label="Pesan kunjungan"
                    caption={`${first.name} · mulai`}
                    price={first.price}
                />
            ) : (
                <MobileStickyCta href={jadwal().url} label="Pesan sekarang" />
            )}
        </div>
    );
}

import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import MobileStickyCta from '@/components/rawela/mobile-sticky-cta';
import SiteFooter from '@/components/rawela/site-footer';
import SiteHeader from '@/components/rawela/site-header';
import type { Service } from '@/types/rawela';

export default function SiteLayout({ children }: { children: ReactNode }) {
    // Landing mengirim `services`; sticky CTA lalu menampilkan layanan pertama + harganya seperti frame mobile.
    const first = usePage<{ services?: Service[] }>().props.services?.[0];

    return (
        <div className="flex min-h-screen flex-col bg-page pb-32 md:pb-0">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            {first ? (
                <MobileStickyCta
                    href="/booking/jadwal"
                    label="Pesan kunjungan"
                    caption={`${first.name} · mulai`}
                    price={first.price}
                />
            ) : (
                <MobileStickyCta
                    href="/booking/jadwal"
                    label="Pesan sekarang"
                />
            )}
        </div>
    );
}

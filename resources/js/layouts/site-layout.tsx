import type { ReactNode } from 'react';
import MobileStickyCta from '@/components/rawela/mobile-sticky-cta';
import SiteFooter from '@/components/rawela/site-footer';
import SiteHeader from '@/components/rawela/site-header';

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-page pb-24 md:pb-0">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <MobileStickyCta href="/booking/jadwal" label="Pesan sekarang" />
        </div>
    );
}

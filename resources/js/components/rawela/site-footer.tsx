import {
    Facebook,
    Instagram,
    Linkedin,
    MessageCircle,
    Youtube,
} from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { WHATSAPP_URL } from '@/lib/contact';

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
    {
        title: 'Layanan',
        links: [
            { label: 'Home visit dokter', href: '/#layanan' },
            { label: 'Perawat ke rumah', href: '/#layanan' },
            { label: 'Fisioterapi', href: '/#layanan' },
            { label: 'Cek lab di rumah', href: '/#layanan' },
        ],
    },
    {
        title: 'Jelajahi',
        links: [
            { label: 'Tenaga medis', href: '/#tenaga-medis' },
            { label: 'Paket & harga', href: '/#harga' },
        ],
    },
    {
        title: 'Bantuan',
        links: [{ label: 'FAQ', href: '/#faq' }],
    },
];
const socials = [Instagram, Facebook, Youtube, Linkedin];

export default function SiteFooter() {
    return (
        <footer className="mx-auto w-full max-w-site px-0 pb-0 md:px-6 md:pb-12">
            <div className="flex flex-col gap-12 bg-inverse p-6 text-slate-300 md:rounded-xl md:p-16">
                <div className="flex flex-col gap-10 md:flex-row md:gap-12">
                    <div className="flex flex-col gap-4 md:flex-1">
                        <div className="flex items-center gap-2.5">
                            <div className="flex size-9 items-center justify-center rounded-sm bg-white text-primary-800">
                                <AppLogoIcon className="size-5" />
                            </div>
                            <span className="font-heading text-title font-bold text-white">
                                Rawela
                            </span>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed">
                            PT Rawela Sehat Indonesia. Klinik berizin Dinkes DKI
                            Jakarta No. 503/1187. Dokter dan perawat ke rumah
                            Anda di Jabodetabek, setiap hari 07.00–21.00.
                        </p>
                        <div className="flex gap-2.5" aria-hidden="true">
                            {socials.map((Icon, i) => (
                                <span
                                    key={i}
                                    className="flex size-10 items-center justify-center rounded-full border border-slate-700"
                                >
                                    <Icon className="size-5" />
                                </span>
                            ))}
                        </div>
                    </div>
                    {columns.map((col) => (
                        <div key={col.title} className="flex flex-col gap-3">
                            <h3 className="text-sm font-semibold text-white">
                                {col.title}
                            </h3>
                            {col.links.map((l) => (
                                <a
                                    key={l.label}
                                    href={l.href}
                                    className="py-1 text-sm transition-colors duration-200 hover:text-white"
                                >
                                    {l.label}
                                </a>
                            ))}
                            {col.title === 'Bantuan' && (
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Chat WhatsApp (tab baru)"
                                    className="mt-1 inline-flex h-11 items-center justify-center gap-2 self-start rounded-full border border-white px-[18px] text-body-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
                                >
                                    <MessageCircle
                                        className="size-5"
                                        aria-hidden="true"
                                    />
                                    Chat WhatsApp
                                </a>
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex flex-col gap-2 border-t border-slate-700 pt-6 text-caption text-slate-400 md:flex-row md:justify-between">
                    <span>
                        © 2026 Rawela. Data pasien dienkripsi dan dilindungi
                        sesuai UU PDP.
                    </span>
                    <span>Bahasa Indonesia</span>
                </div>
            </div>
        </footer>
    );
}

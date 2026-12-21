import {
    Facebook,
    Instagram,
    Linkedin,
    MessageCircle,
    Youtube,
} from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';

type FooterLink = { label: string; href?: string };

// Tanpa href = belum ada tujuan; tampil sebagai teks biasa.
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
        title: 'Perusahaan',
        links: [
            { label: 'Tentang kami' },
            { label: 'Tenaga medis', href: '/#tenaga-medis' },
            { label: 'Karier' },
            { label: 'Artikel kesehatan' },
        ],
    },
    {
        title: 'Bantuan',
        links: [
            { label: 'FAQ', href: '/#faq' },
            { label: 'Kebijakan privasi' },
            { label: 'Syarat & ketentuan' },
        ],
    },
];
const socials = [Instagram, Facebook, Youtube, Linkedin];

export default function SiteFooter() {
    return (
        <footer className="mx-auto w-full max-w-[1248px] px-0 pb-0 md:px-6 md:pb-12">
            <div className="flex flex-col gap-12 bg-inverse p-6 text-slate-300 md:rounded-xl md:p-16">
                <div className="flex flex-col gap-10 md:flex-row md:gap-12">
                    <div className="flex flex-col gap-4 md:flex-1">
                        <div className="flex items-center gap-2.5">
                            <div className="flex size-9 items-center justify-center rounded-sm bg-white text-primary-800">
                                <AppLogoIcon className="size-5" />
                            </div>
                            <span className="font-heading text-[22px] font-bold text-white">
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
                            {col.links.map((l) =>
                                l.href ? (
                                    <a
                                        key={l.label}
                                        href={l.href}
                                        className="text-sm transition-colors duration-200 hover:text-white"
                                    >
                                        {l.label}
                                    </a>
                                ) : (
                                    <span key={l.label} className="text-sm">
                                        {l.label}
                                    </span>
                                ),
                            )}
                            {col.title === 'Bantuan' && (
                                <span className="mt-1 inline-flex h-11 items-center justify-center gap-2 self-start rounded-full border border-white px-[18px] text-[15px] font-semibold text-white">
                                    <MessageCircle className="size-5" />
                                    Chat WhatsApp
                                </span>
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex flex-col gap-2 border-t border-slate-700 pt-6 text-[13px] text-slate-500 md:flex-row md:justify-between">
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

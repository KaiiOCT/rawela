import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import AppLogo from '@/components/app-logo';
import AppLogoIcon from '@/components/app-logo-icon';
import SkipLink from '@/components/rawela/skip-link';

const proofs = [
    { value: '± 2 jam', label: 'rata-rata perawat tiba' },
    { value: '1.200+', label: 'tenaga medis ber-STR' },
    { value: '4,9/5', label: 'dari 12.400 ulasan' },
];

export default function AuthBrandLayout({
    title,
    description,
    backHref,
    backLabel,
    showIllustration = false,
    children,
}: PropsWithChildren<{
    title: string;
    description: string;
    /** Tombol kembali di baris atas (mobile). */
    backHref?: string;
    /** Teks tautan kembali di atas judul (desktop). */
    backLabel?: string;
    /** Blok ilustrasi di atas judul (hanya mobile, layar Masuk). */
    showIllustration?: boolean;
}>) {
    return (
        <div className="flex min-h-dvh bg-white">
            <SkipLink />
            <aside className="relative hidden w-[44%] max-w-[640px] shrink-0 flex-col justify-between overflow-hidden bg-linear-to-br from-primary-800 via-primary-900 to-primary-950 p-14 text-white lg:flex">
                <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-white text-primary-800">
                        <AppLogoIcon className="size-5" />
                    </div>
                    <span className="font-heading text-title font-bold">
                        Rawela
                    </span>
                </div>
                <div className="flex max-w-[528px] flex-col gap-5">
                    {/* Bukan heading: aside ini muncul sebelum h1 halaman di urutan DOM. */}
                    <p className="font-heading text-4xl leading-tight font-bold">
                        Perawatan medis di rumah, tanpa antre.
                    </p>
                    <p className="text-base text-primary-100">
                        Pesan perawat, dokter, atau fisioterapis ber-STR. Pantau
                        kedatangannya langsung dari ponsel.
                    </p>
                    <dl className="mt-1 flex gap-10 border-t border-white/20 pt-5">
                        {proofs.map((p) => (
                            <div
                                key={p.value}
                                className="flex flex-col gap-0.5"
                            >
                                <dt className="font-heading text-title font-bold">
                                    {p.value}
                                </dt>
                                <dd className="text-caption text-primary-100">
                                    {p.label}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </aside>

            <main
                id="konten"
                tabIndex={-1}
                className="flex min-w-0 flex-1 flex-col outline-none lg:items-center lg:justify-center lg:px-16 lg:py-12"
            >
                <div className="flex h-14 items-center gap-1 px-5 lg:hidden">
                    {backHref && (
                        <Link
                            href={backHref}
                            aria-label="Kembali"
                            className="-ml-3 flex size-11 items-center justify-center rounded-full text-foreground focus-ring transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-none"
                        >
                            <ArrowLeft
                                className="size-[22px]"
                                aria-hidden="true"
                            />
                        </Link>
                    )}
                    <Link href={home().url} className="flex items-center">
                        <AppLogo />
                    </Link>
                </div>

                <div className="flex w-full flex-1 flex-col gap-5 px-5 pt-4 pb-7 lg:max-w-[420px] lg:flex-none lg:gap-6 lg:p-0">
                    {showIllustration && (
                        <div
                            aria-hidden
                            className="relative flex h-[180px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-primary-800 via-primary-900 to-primary-950 lg:hidden"
                        >
                            <AppLogoIcon className="size-16 text-white/30" />
                        </div>
                    )}
                    {backHref && backLabel && (
                        <Link
                            href={backHref}
                            className="-mb-2 hidden w-fit items-center gap-1.5 text-sm font-semibold text-primary-800 hover:underline lg:flex"
                        >
                            <ArrowLeft
                                className="size-[18px]"
                                aria-hidden="true"
                            />
                            {backLabel}
                        </Link>
                    )}
                    <div className="flex flex-col gap-2">
                        <h1 className="font-heading text-heading-sm font-bold text-foreground lg:text-heading">
                            {title}
                        </h1>
                        <p className="text-body-sm text-slate-600">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </main>
        </div>
    );
}

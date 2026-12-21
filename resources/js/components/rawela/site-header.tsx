import { masuk, home } from '@/routes';
import { jadwal } from '@/routes/booking';
import { Link } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetClose,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
    { label: 'Layanan', href: '/#layanan' },
    { label: 'Tenaga medis', href: '/#tenaga-medis' },
    { label: 'Paket & harga', href: '/#harga' },
];

export default function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white md:top-6 md:mx-auto md:mt-6 md:w-[calc(100%-3rem)] md:max-w-[1200px] md:rounded-full md:border">
            <div className="flex h-16 items-center justify-between px-4 md:h-[72px] md:px-6">
                <Link
                    href={home().url}
                    className="flex items-center gap-1"
                    aria-label="Rawela, ke beranda"
                >
                    <AppLogo />
                </Link>

                <nav
                    className="hidden items-center gap-8 lg:flex"
                    aria-label="Utama"
                >
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-body-sm font-medium text-slate-900 transition-colors duration-200 hover:text-primary-800"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 lg:flex">
                    <Button asChild variant="ghost">
                        <Link href={masuk().url}>Masuk</Link>
                    </Button>
                    <Button asChild>
                        <Link href={jadwal().url}>Pesan sekarang</Link>
                    </Button>
                </div>

                <Sheet>
                    <SheetTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            aria-label="Buka menu"
                        >
                            <Menu className="size-6" aria-hidden="true" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72 gap-0 p-6">
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                        <SheetDescription className="sr-only">
                            Navigasi utama Rawela
                        </SheetDescription>
                        <nav
                            className="mt-8 flex flex-col"
                            aria-label="Menu seluler"
                        >
                            {navItems.map((item) => (
                                <SheetClose asChild key={item.label}>
                                    <a
                                        href={item.href}
                                        className="py-3 text-base font-medium text-slate-900"
                                    >
                                        {item.label}
                                    </a>
                                </SheetClose>
                            ))}
                        </nav>
                        <div className="mt-6 flex flex-col gap-3">
                            <Button asChild variant="outline">
                                <Link href={masuk().url}>Masuk</Link>
                            </Button>
                            <Button asChild>
                                <Link href={jadwal().url}>Pesan sekarang</Link>
                            </Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}

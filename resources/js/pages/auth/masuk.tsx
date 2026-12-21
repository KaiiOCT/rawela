import { Head, Link } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';
import GoogleLogo from '@/components/rawela/google-logo';
import { Button } from '@/components/ui/button';
import AuthBrandLayout from '@/layouts/auth-brand-layout';
import { daftar } from '@/routes';

export default function Masuk() {
    return (
        <AuthBrandLayout
            title="Masuk ke Rawela"
            description="Masuk atau daftar dengan akun Google. Tanpa kata sandi, tanpa kode OTP."
            showIllustration
        >
            <Head title="Masuk" />
            <div className="flex flex-1 flex-col gap-5 lg:flex-none lg:gap-6">
                <p className="order-1 flex gap-2.5 rounded-md bg-primary-50 px-3.5 py-3 text-caption text-slate-600 lg:order-2">
                    <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 size-[18px] shrink-0 text-primary-800"
                    />
                    Kami hanya memakai nama dan email dari akun Google Anda.
                    Belum punya akun Rawela? Akun dibuat otomatis saat pertama
                    kali masuk.
                </p>

                {/* shortcut: demo langsung ke Lengkapi profil; backend ganti dengan redirect Socialite ke Google. */}
                <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="order-2 mt-auto w-full gap-3 lg:order-1 lg:mt-0"
                >
                    <Link href={daftar().url}>
                        <GoogleLogo className="size-5" />
                        Lanjutkan dengan Google
                    </Link>
                </Button>

                <p className="order-3 text-center text-caption text-slate-500">
                    Dengan masuk, Anda menyetujui Syarat & Ketentuan dan
                    Kebijakan Privasi Rawela.
                </p>
            </div>
        </AuthBrandLayout>
    );
}

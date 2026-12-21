import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import FormField from '@/components/rawela/form-field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthBrandLayout from '@/layouts/auth-brand-layout';
import { normalizePhone } from '@/lib/phone';
import { daftar, otp } from '@/routes';

export default function Masuk() {
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const normalized = normalizePhone(phone);

        if (!normalized) {
            setError('Nomor HP tidak valid');

            return;
        }

        router.visit(otp({ query: { phone: normalized } }).url);
    };

    return (
        <AuthBrandLayout
            title="Masuk ke Rawela"
            description="Masukkan nomor HP yang terdaftar. Kami kirim kode OTP lewat WhatsApp."
            showIllustration
        >
            <Head title="Masuk" />
            <form
                onSubmit={submit}
                noValidate
                className="flex flex-1 flex-col gap-5 lg:flex-none lg:gap-6"
            >
                <FormField
                    id="phone"
                    label="Nomor HP"
                    helper="Pastikan nomor aktif di WhatsApp"
                    error={error}
                >
                    <Input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        autoFocus
                        placeholder="0812 3456 7890"
                        value={phone}
                        aria-invalid={!!error}
                        aria-describedby={error ? 'phone-error' : undefined}
                        onChange={(e) => {
                            setPhone(e.target.value);
                            setError('');
                        }}
                    />
                </FormField>

                <div className="mt-auto flex flex-col gap-3.5 lg:mt-0 lg:gap-6">
                    <Button type="submit" size="lg" className="w-full">
                        Kirim kode OTP
                    </Button>
                    <p className="flex justify-center gap-1 text-sm text-slate-600">
                        Belum punya akun?
                        <Link
                            href={daftar().url}
                            className="font-semibold text-primary-800 hover:underline"
                        >
                            Daftar sekarang
                        </Link>
                    </p>
                    <p className="text-[13px] text-slate-500">
                        Dengan masuk, Anda menyetujui Syarat & Ketentuan dan
                        Kebijakan Privasi Rawela.
                    </p>
                </div>
            </form>
        </AuthBrandLayout>
    );
}

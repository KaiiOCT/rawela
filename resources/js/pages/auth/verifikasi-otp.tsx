import { dashboard as akunDashboard } from '@/routes/akun';
import { Head, router } from '@inertiajs/react';
import { MessageCircle, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import AuthBrandLayout from '@/layouts/auth-brand-layout';
import { formatCountdown } from '@/lib/booking';
import { formatPhoneDisplay } from '@/lib/phone';
import { masuk } from '@/routes';

const RESEND_SECONDS = 60;

const slotClass =
    'h-14 flex-1 rounded-md border border-slate-300 bg-white text-2xl font-bold text-foreground transition-[border-color,box-shadow] duration-200 lg:h-16 lg:text-[26px] data-[filled=true]:border-slate-400 data-[active=true]:border-2 data-[active=true]:border-primary-800! data-[active=true]:ring-4 data-[active=true]:ring-blue-500/30';

export default function VerifikasiOtp({ phone }: { phone: string }) {
    const [code, setCode] = useState('');
    const [seconds, setSeconds] = useState(RESEND_SECONDS);

    useEffect(() => {
        if (seconds <= 0) {
            return;
        }

        const t = setTimeout(() => setSeconds((s) => s - 1), 1000);

        return () => clearTimeout(t);
    }, [seconds]);

    const submit = (e: FormEvent) => {
        e.preventDefault();

        if (code.length === 6) {
            router.visit(akunDashboard().url);
        }
    };

    const timer = formatCountdown(seconds);

    return (
        <AuthBrandLayout
            title="Masukkan kode OTP"
            description={`Kode 6 digit sudah dikirim via WhatsApp ke ${formatPhoneDisplay(phone)}.`}
            backHref={masuk().url}
            backLabel="Ganti nomor"
        >
            <Head title="Verifikasi OTP" />
            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-5 lg:flex-none lg:gap-6"
            >
                <InputOTP
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    value={code}
                    onChange={setCode}
                    aria-label="Kode OTP 6 digit"
                    containerClassName="w-full gap-2 lg:gap-3"
                >
                    <InputOTPGroup className="w-full gap-2 lg:gap-3">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <InputOTPSlot
                                key={i}
                                index={i}
                                className={slotClass}
                            />
                        ))}
                    </InputOTPGroup>
                </InputOTP>

                <div className="flex items-center gap-1.5 text-sm text-slate-600">
                    <Timer className="size-4" aria-hidden />
                    {seconds > 0 ? (
                        <>
                            Kirim ulang kode dalam
                            <span
                                className="font-semibold text-foreground tabular-nums"
                                aria-live="off"
                            >
                                {timer}
                            </span>
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setSeconds(RESEND_SECONDS)}
                            className="font-semibold text-primary-800 hover:underline focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none"
                        >
                            Kirim ulang
                        </button>
                    )}
                </div>

                <div className="order-3 flex gap-2.5 rounded-md bg-slate-50 px-3.5 py-3 text-[13px] text-slate-600 lg:order-5">
                    <MessageCircle
                        className="size-[18px] shrink-0"
                        aria-hidden
                    />
                    <p>
                        Tidak menerima kode? Cek WhatsApp di nomor tersebut,
                        atau kirim ulang lewat SMS setelah waktu habis.
                    </p>
                </div>
                <div className="order-4 mt-auto flex flex-col gap-3.5 lg:mt-0 lg:gap-6">
                    <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={code.length < 6}
                    >
                        Verifikasi
                    </Button>
                </div>
            </form>
        </AuthBrandLayout>
    );
}

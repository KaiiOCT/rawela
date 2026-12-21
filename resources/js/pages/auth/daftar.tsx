import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import FormField from '@/components/rawela/form-field';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import AuthBrandLayout from '@/layouts/auth-brand-layout';
import { useInitials } from '@/hooks/use-initials';
import { normalizePhone } from '@/lib/phone';
import { masuk } from '@/routes';
import { dashboard as akunDashboard } from '@/routes/akun';
import type { GoogleAccount } from '@/types/rawela';

type Errors = Partial<
    Record<'name' | 'age' | 'phone' | 'address' | 'consent', string>
>;

const ADDRESS_MAX = 500;

export default function Daftar({
    googleAccount,
}: {
    googleAccount: GoogleAccount;
}) {
    const getInitials = useInitials();
    const [name, setName] = useState(googleAccount.name);
    const [age, setAge] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [consent, setConsent] = useState(false);
    const [errors, setErrors] = useState<Errors>({});

    const clear = (key: keyof Errors) =>
        setErrors((prev) => ({ ...prev, [key]: undefined }));

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const normalized = normalizePhone(phone);
        const ageNumber = Number(age);
        const next: Errors = {};

        if (!name.trim()) {
            next.name = 'Nama lengkap wajib diisi';
        }

        if (!Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 120) {
            next.age = 'Usia harus 1–120 tahun';
        }

        if (!normalized) {
            next.phone = 'Nomor HP tidak valid';
        }

        if (!address.trim()) {
            next.address = 'Alamat wajib diisi';
        }

        if (!consent) {
            next.consent = 'Anda perlu menyetujui syarat & kebijakan privasi';
        }

        setErrors(next);

        const first = (
            ['name', 'age', 'phone', 'address', 'consent'] as const
        ).find((k) => next[k]);

        if (first) {
            document.getElementById(first)?.focus();
        }

        if (Object.keys(next).length === 0 && normalized) {
            router.visit(akunDashboard().url);
        }
    };

    const describe = (key: keyof Errors, id: string) =>
        errors[key] ? `${id}-error` : undefined;

    return (
        <AuthBrandLayout
            title="Lengkapi profil Anda"
            description="Satu langkah lagi. Data ini dipakai perawat untuk menghubungi dan mendatangi Anda."
            backHref={masuk().url}
        >
            <Head title="Lengkapi profil" />
            <form
                onSubmit={submit}
                noValidate
                className="flex flex-1 flex-col gap-5 lg:flex-none lg:gap-6"
            >
                <div className="flex items-center gap-3 rounded-md bg-subtle px-3.5 py-3">
                    <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-800"
                    >
                        {getInitials(googleAccount.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-500">
                            Masuk dengan Google
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900">
                            {googleAccount.email}
                        </p>
                    </div>
                    <Link
                        href={masuk().url}
                        className="text-sm font-semibold text-primary-800 hover:underline"
                    >
                        Ganti akun
                    </Link>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:gap-4 lg:gap-4">
                    <FormField
                        id="name"
                        label="Nama lengkap"
                        required
                        error={errors.name}
                        className="sm:flex-1"
                    >
                        <Input
                            id="name"
                            autoComplete="name"
                            placeholder="Contoh: Siti Rahmawati"
                            value={name}
                            aria-invalid={!!errors.name}
                            aria-describedby={describe('name', 'name')}
                            onChange={(e) => {
                                setName(e.target.value);
                                clear('name');
                            }}
                        />
                    </FormField>
                    <FormField
                        id="age"
                        label="Usia"
                        required
                        error={errors.age}
                        className="w-40 sm:w-30"
                    >
                        <Input
                            id="age"
                            type="number"
                            inputMode="numeric"
                            autoFocus
                            min={1}
                            max={120}
                            placeholder="38"
                            value={age}
                            aria-invalid={!!errors.age}
                            aria-describedby={describe('age', 'age')}
                            onChange={(e) => {
                                setAge(e.target.value);
                                clear('age');
                            }}
                        />
                    </FormField>
                </div>

                <FormField
                    id="phone"
                    label="Nomor HP"
                    required
                    helper="Dipakai perawat untuk menghubungi Anda"
                    error={errors.phone}
                >
                    <Input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="0812 3456 7890"
                        value={phone}
                        aria-invalid={!!errors.phone}
                        aria-describedby={describe('phone', 'phone')}
                        onChange={(e) => {
                            setPhone(e.target.value);
                            clear('phone');
                        }}
                    />
                </FormField>

                <FormField
                    id="address"
                    label="Alamat"
                    required
                    error={errors.address}
                >
                    <textarea
                        id="address"
                        rows={3}
                        maxLength={ADDRESS_MAX}
                        autoComplete="street-address"
                        placeholder="Jalan, nomor rumah, kelurahan, kota"
                        value={address}
                        aria-invalid={!!errors.address}
                        aria-describedby={describe('address', 'address')}
                        onChange={(e) => {
                            setAddress(e.target.value);
                            clear('address');
                        }}
                        className="min-h-24 w-full resize-none rounded-md border border-input bg-white px-4 py-3 text-base text-foreground transition-[color,border-color,box-shadow] duration-200 outline-none placeholder:text-slate-400 focus-visible:border-[1.5px] focus-visible:border-primary-800 focus-visible:ring-4 focus-visible:ring-blue-500/30 aria-invalid:border-[1.5px] aria-invalid:border-danger-solid"
                    />
                    <p className="-mt-1 text-right text-[13px] text-slate-500 tabular-nums">
                        {address.length}/{ADDRESS_MAX}
                    </p>
                </FormField>

                <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-3">
                        <Checkbox
                            id="consent"
                            checked={consent}
                            aria-invalid={!!errors.consent}
                            aria-describedby={describe('consent', 'consent')}
                            onCheckedChange={(v) => {
                                setConsent(v === true);
                                clear('consent');
                            }}
                        />
                        <label
                            htmlFor="consent"
                            className="text-sm text-slate-600"
                        >
                            Saya menyetujui Syarat & Ketentuan dan Kebijakan
                            Privasi Rawela.
                        </label>
                    </div>
                    <InputError id="consent-error" message={errors.consent} />
                </div>

                <div className="mt-2 flex flex-col gap-3.5 lg:mt-0 lg:gap-6">
                    <Button type="submit" size="lg" className="w-full">
                        Simpan dan lanjutkan
                    </Button>
                </div>
            </form>
        </AuthBrandLayout>
    );
}

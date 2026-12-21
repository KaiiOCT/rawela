import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Beranda" />
            <section className="mx-auto max-w-7xl px-4 py-24 md:px-6">
                <h1 className="font-heading text-3xl font-bold text-primary-800 md:text-5xl">
                    Perawatan medis, langsung di rumah Anda
                </h1>
            </section>
        </>
    );
}

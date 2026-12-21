import { BadgeCheck, IdCard, Lock, PackageCheck } from 'lucide-react';
import Reveal from '@/components/rawela/reveal';

const items = [
    { icon: BadgeCheck, title: 'Izin Dinkes DKI', sub: 'No. 503/1187' },
    { icon: IdCard, title: 'STR & SIP aktif', sub: 'Dicek tiap 6 bulan' },
    { icon: PackageCheck, title: 'Alat steril', sub: 'Sekali pakai, disegel' },
    { icon: Lock, title: 'Data pasien aman', sub: 'Dilindungi UU PDP' },
];

export default function TrustStrip() {
    return (
        <section className="bg-subtle md:border-y md:border-slate-200 md:bg-white">
            <Reveal
                as="ul"
                className="mx-auto grid w-full max-w-site grid-cols-2 gap-3 p-5 md:px-6 md:py-7 lg:flex lg:justify-between"
            >
                {items.map(({ icon: Icon, title, sub }) => (
                    <li
                        key={title}
                        className="flex items-center gap-2 md:gap-3"
                    >
                        <span className="flex shrink-0 items-center justify-center md:size-11 md:rounded-md md:bg-primary-50">
                            <Icon
                                className="size-5 text-primary-800 md:size-[22px]"
                                aria-hidden="true"
                            />
                        </span>
                        <span className="flex flex-col gap-0.5">
                            <span className="text-sm font-semibold text-slate-900 md:text-base">
                                {title}
                            </span>
                            <span className="hidden text-sm text-slate-600 md:block">
                                {sub}
                            </span>
                        </span>
                    </li>
                ))}
            </Reveal>
        </section>
    );
}

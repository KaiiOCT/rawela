import { ArrowRight, Minus, Plus } from 'lucide-react';
import Reveal from '@/components/rawela/reveal';
import SectionHeading from '@/components/rawela/section-heading';
import { Button } from '@/components/ui/button';
import { WHATSAPP_URL } from '@/lib/contact';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import type { Faq } from '@/types/rawela';

export default function FaqSection({ faqs }: { faqs: Faq[] }) {
    return (
        <section id="faq" className="scroll-mt-20 bg-white md:scroll-mt-28">
            <Reveal className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 py-10 md:px-6 md:py-24 lg:flex-row lg:gap-20">
                <div className="flex flex-col gap-8 lg:w-[400px] lg:shrink-0">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Pertanyaan yang sering diajukan"
                        description="Tidak menemukan jawabannya? Admin kami siap membantu setiap hari 07.00–21.00."
                    />
                    <div className="hidden flex-col gap-4 rounded-lg bg-primary-50 p-6 md:flex">
                        <h3 className="font-semibold text-slate-900">
                            Bingung pilih layanan?
                        </h3>
                        <p className="text-sm leading-normal text-slate-600">
                            Ceritakan kondisi pasien, admin kami bantu pilihkan
                            dalam 5 menit.
                        </p>
                        <Button asChild className="self-start">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Chat WhatsApp (tab baru)"
                            >
                                Chat WhatsApp
                                <ArrowRight aria-hidden="true" />
                            </a>
                        </Button>
                    </div>
                </div>

                <div className="flex flex-1 flex-col">
                    {faqs.map((f, i) => (
                        <Collapsible
                            key={f.question}
                            defaultOpen={i === 0}
                            className="group border-b border-slate-200"
                        >
                            <CollapsibleTrigger className="flex w-full items-center gap-4 rounded-sm py-4 text-left leading-normal font-semibold text-slate-900 focus-ring outline-none">
                                <span className="flex-1">{f.question}</span>
                                {/* Plus (tutup) berputar lalu memudar jadi Minus (buka), seperti FAQ Item di desain. */}
                                <span className="relative size-5 shrink-0">
                                    <Plus
                                        className="absolute inset-0 size-5 transition-[rotate,opacity] duration-200 ease-out group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0 motion-reduce:transition-none"
                                        aria-hidden="true"
                                    />
                                    <Minus
                                        className="absolute inset-0 size-5 -rotate-90 opacity-0 transition-[rotate,opacity] duration-200 ease-out group-data-[state=open]:rotate-0 group-data-[state=open]:opacity-100 motion-reduce:transition-none"
                                        aria-hidden="true"
                                    />
                                </span>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                                <p className="pb-4 text-body-sm leading-[1.6] text-slate-600">
                                    {f.answer}
                                </p>
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}

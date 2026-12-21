import { Head } from '@inertiajs/react';
import CtaSection from '@/components/rawela/landing/cta-section';
import FaqSection from '@/components/rawela/landing/faq-section';
import Hero from '@/components/rawela/landing/hero';
import HowItWorks from '@/components/rawela/landing/how-it-works';
import NursesSection from '@/components/rawela/landing/nurses-section';
import PricingSection from '@/components/rawela/landing/pricing-section';
import ServicesSection from '@/components/rawela/landing/services-section';
import TestimonialsSection from '@/components/rawela/landing/testimonials-section';
import TrustStrip from '@/components/rawela/landing/trust-strip';
import SiteLayout from '@/layouts/site-layout';
import type { Faq, Nurse, Service, Testimonial } from '@/types/rawela';

export default function Welcome({
    services,
    nurses,
    testimonials,
    faqs,
}: {
    services: Service[];
    nurses: Nurse[];
    testimonials: Testimonial[];
    faqs: Faq[];
}) {
    return (
        <>
            <Head title="Beranda" />
            <Hero />
            <TrustStrip />
            <ServicesSection services={services} />
            {services[0] && <HowItWorks service={services[0]} />}
            <NursesSection nurses={nurses} />
            <PricingSection services={services} />
            <TestimonialsSection testimonials={testimonials} />
            <FaqSection faqs={faqs} />
            <CtaSection />
        </>
    );
}

Welcome.layout = SiteLayout;

import { Head } from '@inertiajs/react';
import { ClosingCta } from '@/components/home/closing-cta';
import { ServiceDetail } from '@/components/services/service-detail';
import { ServicesHero } from '@/components/services/services-hero';
import { ServicesOverview } from '@/components/services/services-overview';
import { WorkingApproach } from '@/components/services/working-approach';
import { services } from '@/data/services';

export default function ServicesIndex() {
    return (
        <>
            <Head title="Services">
                <meta
                    name="description"
                    content="Amethyst designs and builds websites, web applications, UI/UX and digital brands. Explore what each service includes."
                />
            </Head>
            <ServicesHero />
            <ServicesOverview />
            {services.map((service, index) => (
                <ServiceDetail
                    key={service.slug}
                    service={service}
                    index={index}
                />
            ))}
            <WorkingApproach />
            <ClosingCta
                eyebrow="Start a project"
                title="Tell us what you need."
                description="Describe your idea on WhatsApp and we’ll tell you honestly what it would take."
            />
        </>
    );
}

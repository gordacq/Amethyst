import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/site/container';
import { formatIndex } from '@/lib/format';
import { whatsappUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/content';

type ServiceDetailProps = {
    service: Service;
    index: number;
};

export function ServiceDetail({ service, index }: ServiceDetailProps) {
    const Icon = service.icon;
    const titleId = `${service.slug}-title`;
    const reversed = index % 2 === 1;

    return (
        <section
            id={service.slug}
            aria-labelledby={titleId}
            className="scroll-mt-24 border-t border-border py-24 md:py-32"
        >
            <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className={cn('lg:col-span-5', reversed && 'lg:order-2')}>
                    <div className="lg:sticky lg:top-28">
                        <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-accent text-brand-soft">
                            <Icon aria-hidden="true" className="size-6" />
                        </span>
                        <p className="mt-8 text-sm font-medium tracking-widest text-brand-soft uppercase">
                            Service {formatIndex(index)}
                        </p>
                        <h2
                            id={titleId}
                            className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl"
                        >
                            {service.title}
                        </h2>
                        <p className="mt-6 leading-relaxed text-muted-foreground md:text-lg">
                            {service.overview}
                        </p>
                        <p className="mt-6 border-l-2 border-brand pl-4 leading-relaxed">
                            {service.value}
                        </p>
                        {whatsappUrl ? (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand-soft transition-colors hover:text-foreground"
                            >
                                Discuss this service
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-4"
                                />
                                <span className="sr-only">
                                    (opens WhatsApp in a new tab)
                                </span>
                            </a>
                        ) : null}
                    </div>
                </div>

                <div className={cn('lg:col-span-7', reversed && 'lg:order-1')}>
                    <h3 className="text-xs tracking-widest text-muted-foreground uppercase">
                        What you can request
                    </h3>
                    <ul className="mt-6 divide-y divide-border border-y border-border">
                        {service.offerings.map((offering) => (
                            <li
                                key={offering.title}
                                className="grid gap-2 py-6 sm:grid-cols-[1fr_1.6fr] sm:gap-8"
                            >
                                <h4 className="font-medium">
                                    {offering.title}
                                </h4>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {offering.description}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <h3 className="mt-12 text-xs tracking-widest text-muted-foreground uppercase">
                        Suitable for
                    </h3>
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {service.suitableFor.map((item) => (
                            <li
                                key={item}
                                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}

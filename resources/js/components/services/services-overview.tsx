import { ArrowDown } from 'lucide-react';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import { services } from '@/data/services';
import { formatIndex } from '@/lib/format';

export function ServicesOverview() {
    return (
        <section
            id="overview"
            aria-labelledby="overview-title"
            className="scroll-mt-24 border-t border-border py-24 md:py-32"
        >
            <Container>
                <SectionHeading
                    id="overview-title"
                    eyebrow="Overview"
                    title="Everything we offer, at a glance."
                    description="Each service stands on its own, and all four are designed to fit together."
                />

                <ul className="mt-16 divide-y divide-border border-y border-border">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <li
                                key={service.slug}
                                className="grid gap-6 py-10 md:grid-cols-[3rem_1fr_1.4fr_auto] md:gap-10"
                            >
                                <span className="text-sm text-muted-foreground tabular-nums">
                                    {formatIndex(index)}
                                </span>
                                <div className="flex items-start gap-4">
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-accent text-brand-soft">
                                        <Icon
                                            aria-hidden="true"
                                            className="size-5"
                                        />
                                    </span>
                                    <h3 className="pt-2 text-xl font-semibold tracking-tight md:text-2xl">
                                        {service.title}
                                    </h3>
                                </div>
                                <div>
                                    <p className="leading-relaxed text-muted-foreground">
                                        {service.summary}
                                    </p>
                                    <ul className="mt-5 flex flex-wrap gap-2">
                                        {service.highlights.map((highlight) => (
                                            <li
                                                key={highlight}
                                                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                                            >
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <a
                                    href={`#${service.slug}`}
                                    aria-label={`Details: ${service.title}`}
                                    className="inline-flex items-center gap-2 text-sm font-medium text-brand-soft transition-colors hover:text-foreground md:pt-2"
                                >
                                    Details
                                    <ArrowDown
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </Container>
        </section>
    );
}

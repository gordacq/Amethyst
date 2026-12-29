import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import { services } from '@/data/services';
import { cn } from '@/lib/utils';

// Bento rhythm on a 6-column grid: wide, narrow, narrow, wide.
const spans = [
    'lg:col-span-4',
    'lg:col-span-2',
    'lg:col-span-2',
    'lg:col-span-4',
];

export function ServicesPreview() {
    return (
        <section
            aria-labelledby="services-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container>
                <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <SectionHeading
                        id="services-title"
                        eyebrow="What we do"
                        title="Four disciplines, one coherent result."
                        description="Design and engineering work best together. Pick one discipline, or let us handle the whole path from idea to launch."
                    />
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 text-sm font-medium text-brand-soft transition-colors hover:text-foreground"
                    >
                        All services
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                </div>

                <ul className="mt-16 grid gap-4 md:gap-6 lg:grid-cols-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <li
                                key={service.slug}
                                className={cn(
                                    'flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-brand/40 md:p-10',
                                    spans[index],
                                )}
                            >
                                <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-accent text-brand-soft">
                                    <Icon
                                        aria-hidden="true"
                                        className="size-5"
                                    />
                                </span>
                                <h3 className="mt-8 text-xl font-semibold tracking-tight md:text-2xl">
                                    {service.title}
                                </h3>
                                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                                    {service.summary}
                                </p>
                                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                                    {service.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                                        >
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ul>
            </Container>
        </section>
    );
}

import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/site/container';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { formatIndex } from '@/lib/format';
import { whatsappUrl } from '@/lib/site';

export function ServicesHero() {
    return (
        <section
            aria-labelledby="services-hero-title"
            className="relative overflow-hidden"
        >
            <Container className="grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:py-32">
                <div>
                    <p className="flex items-center gap-3 text-sm font-medium tracking-widest text-brand-soft uppercase">
                        <span
                            aria-hidden="true"
                            className="h-px w-8 bg-brand"
                        />
                        Services
                    </p>
                    <h1
                        id="services-hero-title"
                        className="mt-8 text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
                    >
                        What we build,{' '}
                        <span className="text-brand-soft">
                            and how we build it.
                        </span>
                    </h1>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                        Amethyst designs and builds websites, web applications
                        and digital brands. Choose a single service, or combine
                        them into one continuous project.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        {whatsappUrl ? (
                            <Button asChild size="lg">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Discuss your project on WhatsApp (opens in a new tab)"
                                >
                                    Discuss your project
                                    <ArrowUpRight aria-hidden="true" />
                                </a>
                            </Button>
                        ) : null}
                        <Button
                            asChild
                            size="lg"
                            variant={whatsappUrl ? 'outline' : 'default'}
                        >
                            <a href="#overview">Browse services</a>
                        </Button>
                    </div>
                </div>

                <div className="relative isolate">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 -right-10 -z-10 size-72 rounded-full bg-brand/25 blur-[100px]"
                    />
                    <nav
                        aria-label="Services index"
                        className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8"
                    >
                        <p className="text-xs tracking-widest text-muted-foreground uppercase">
                            Four disciplines
                        </p>
                        <ol className="mt-6 divide-y divide-border">
                            {services.map((service, index) => (
                                <li key={service.slug}>
                                    <a
                                        href={`#${service.slug}`}
                                        className="group flex items-center gap-4 py-4 transition-colors hover:text-brand-soft"
                                    >
                                        <span className="text-sm text-muted-foreground tabular-nums">
                                            {formatIndex(index)}
                                        </span>
                                        <span className="flex-1 font-medium">
                                            {service.title}
                                        </span>
                                        <ArrowDown
                                            aria-hidden="true"
                                            className="size-4 text-muted-foreground transition-colors group-hover:text-brand-soft"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>
            </Container>
        </section>
    );
}

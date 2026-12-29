import { ArrowUpRight } from 'lucide-react';
import { Crystal } from '@/components/home/crystal';
import { Container } from '@/components/site/container';
import { Button } from '@/components/ui/button';
import { whatsappUrl } from '@/lib/site';

export function Hero() {
    return (
        <section
            aria-labelledby="hero-title"
            className="relative overflow-hidden"
        >
            <Container className="grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-32">
                <div>
                    <p className="flex items-center gap-3 text-sm font-medium tracking-widest text-brand-soft uppercase">
                        <span
                            aria-hidden="true"
                            className="h-px w-8 bg-brand"
                        />
                        Digital agency
                    </p>
                    <h1
                        id="hero-title"
                        className="mt-8 text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
                    >
                        We craft digital experiences{' '}
                        <span className="text-brand-soft">
                            beyond the ordinary.
                        </span>
                    </h1>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                        We combine design, technology and creativity to build
                        meaningful digital products.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        {whatsappUrl ? (
                            <Button asChild size="lg">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Let’s Talk on WhatsApp (opens in a new tab)"
                                >
                                    Let’s Talk
                                    <ArrowUpRight aria-hidden="true" />
                                </a>
                            </Button>
                        ) : null}
                        <Button
                            asChild
                            size="lg"
                            variant={whatsappUrl ? 'outline' : 'default'}
                        >
                            <a href="#work">Explore Our Work</a>
                        </Button>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
                    <Crystal className="h-auto w-full" />
                    <div className="absolute bottom-6 left-0 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs tracking-widest text-foreground/80 uppercase backdrop-blur-md">
                        Design · Technology · Creativity
                    </div>
                </div>
            </Container>
        </section>
    );
}

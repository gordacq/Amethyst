import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/site/container';
import { Button } from '@/components/ui/button';
import { whatsappUrl } from '@/lib/site';

function CtaAction() {
    if (whatsappUrl) {
        return (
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
        );
    }

    if (import.meta.env.DEV) {
        return (
            <p className="text-sm text-muted-foreground">
                Dev hint: set VITE_WHATSAPP_NUMBER in .env to enable the
                WhatsApp button.
            </p>
        );
    }

    return null;
}

type ClosingCtaProps = {
    eyebrow?: string;
    title?: string;
    description?: string;
};

export function ClosingCta({
    eyebrow = 'Start a project',
    title = 'Have a project in mind?',
    description = 'Let’s create something extraordinary.',
}: ClosingCtaProps) {
    return (
        <section
            aria-labelledby="cta-title"
            className="relative isolate overflow-hidden border-t border-border py-24 md:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[120px]"
            />
            <Container>
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-16 text-center backdrop-blur-xl md:px-16 md:py-24">
                    <p className="text-sm font-medium tracking-widest text-brand-soft uppercase">
                        {eyebrow}
                    </p>
                    <h2
                        id="cta-title"
                        className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
                    >
                        {title}
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                    <div className="mt-10 flex justify-center">
                        <CtaAction />
                    </div>
                </div>
            </Container>
        </section>
    );
}

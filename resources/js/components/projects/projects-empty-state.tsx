import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Crystal } from '@/components/home/crystal';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';

export function ProjectsEmptyState() {
    return (
        <section
            aria-labelledby="showcase-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                    <SectionHeading
                        id="showcase-title"
                        eyebrow="Showcase"
                        title="The showcase is being prepared."
                        description="We would rather show a few real projects than many invented ones. Case studies will appear here as soon as they are ready."
                    />
                    <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                        If we publish concept work along the way, it will always
                        be labelled as a Concept Project.
                    </p>
                    <Link
                        href="/services"
                        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand-soft transition-colors hover:text-foreground"
                    >
                        See what we build
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                </div>

                <div className="lg:col-span-6">
                    <div
                        aria-hidden="true"
                        className="relative mx-auto aspect-square w-full max-w-md"
                    >
                        <div className="absolute inset-0 rounded-[3rem] border border-border" />
                        <div className="absolute inset-[8%] rounded-[2.5rem] border border-border" />
                        <div className="absolute inset-[16%] rounded-[2rem] border border-brand/20" />
                        <div className="absolute inset-[24%] rounded-[1.5rem] border border-brand/30 bg-[radial-gradient(70%_70%_at_50%_40%,rgba(139,92,246,0.22),transparent_75%)]" />
                        <Crystal className="absolute inset-x-[20%] bottom-[10%] h-auto w-[60%]" />
                    </div>
                </div>
            </Container>
        </section>
    );
}

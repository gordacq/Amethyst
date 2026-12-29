import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Crystal } from '@/components/home/crystal';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';

type FrameProps = {
    className?: string;
    children?: React.ReactNode;
};

function Frame({ className, children }: FrameProps) {
    return (
        <div
            className={cn(
                'relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-border bg-card/40 p-5 md:p-6',
                className,
            )}
        >
            <p className="relative text-xs tracking-widest text-muted-foreground uppercase">
                Case study
            </p>
            <p className="relative text-sm text-muted-foreground">
                In preparation
            </p>
            {children}
        </div>
    );
}

function WorkPlaceholder() {
    return (
        <div aria-hidden="true" className="grid grid-cols-2 gap-4 md:gap-6">
            <Frame className="col-span-2 aspect-[16/10]">
                <Crystal className="pointer-events-none absolute right-4 bottom-0 h-[85%] w-auto opacity-30" />
            </Frame>
            <Frame className="aspect-[4/5]" />
            <Frame className="mt-10 aspect-[4/5]" />
        </div>
    );
}

export function SelectedWork() {
    const featured = projects.slice(0, 3);

    return (
        <section
            id="work"
            aria-labelledby="work-title"
            className="scroll-mt-24 border-t border-border py-24 md:py-32"
        >
            <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                    <SectionHeading
                        id="work-title"
                        eyebrow="Selected work"
                        title="Case studies, taking shape."
                        description="Our first case studies are in preparation. Each one will show the real problem, the process and the result, with real screens and nothing staged."
                    />
                    <Link
                        href="/projects"
                        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand-soft transition-colors hover:text-foreground"
                    >
                        View projects
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                </div>

                <div className="lg:col-span-7">
                    {featured.length > 0 ? (
                        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6">
                            {featured.map((project) => (
                                <li key={project.slug}>
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="block h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/40"
                                    >
                                        <p className="text-xs tracking-widest text-brand-soft uppercase">
                                            {project.category}
                                        </p>
                                        <h3 className="mt-3 text-xl font-semibold tracking-tight">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                            {project.summary}
                                        </p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <WorkPlaceholder />
                    )}
                </div>
            </Container>
        </section>
    );
}

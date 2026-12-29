import { Container } from '@/components/site/container';
import { formatIndex } from '@/lib/format';

const documentation = [
    {
        title: 'The problem',
        description: 'What the project needed to solve, and for whom.',
    },
    {
        title: 'The approach',
        description:
            'The decisions behind the structure, the design and the technology.',
    },
    {
        title: 'The result',
        description: 'What was actually built, shown with real screens.',
    },
];

export function ProjectsHero() {
    return (
        <section aria-labelledby="projects-hero-title">
            <Container className="pt-20 pb-24 md:pt-28 md:pb-28 lg:pt-32">
                <p className="flex items-center gap-3 text-sm font-medium tracking-widest text-brand-soft uppercase">
                    <span aria-hidden="true" className="h-px w-8 bg-brand" />
                    Projects
                </p>

                <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h1
                        id="projects-hero-title"
                        className="text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:col-span-8 lg:text-7xl xl:text-8xl"
                    >
                        Work that rewards{' '}
                        <span className="text-brand-soft">a closer look.</span>
                    </h1>
                    <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:pb-2">
                        This is where Amethyst’s work is collected. Every
                        project is documented honestly: what it needed, how we
                        approached it and what was actually built.
                    </p>
                </div>

                <ol className="mt-20 grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
                    {documentation.map((item, index) => (
                        <li key={item.title}>
                            <p className="text-sm text-brand-soft tabular-nums">
                                {formatIndex(index)}
                            </p>
                            <p className="mt-3 font-medium">{item.title}</p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {item.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

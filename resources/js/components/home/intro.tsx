import { Container } from '@/components/site/container';

const principles = [
    {
        title: 'Design',
        description:
            'Interfaces with a clear point of view: hierarchy, rhythm and restraint, so the content does the talking.',
    },
    {
        title: 'Technology',
        description:
            'Modern, maintainable code, with performance and accessibility considered from the first line.',
    },
    {
        title: 'Creativity',
        description:
            'Ideas that belong to the brand and its audience, not borrowed from a template.',
    },
];

export function Intro() {
    return (
        <section
            aria-labelledby="intro-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container>
                <h2
                    id="intro-title"
                    className="text-sm font-medium tracking-widest text-brand-soft uppercase"
                >
                    Who we are
                </h2>
                <p className="mt-8 max-w-5xl text-3xl leading-[1.2] font-medium tracking-tight md:text-5xl">
                    Amethyst grows quietly inside a plain-looking stone.{' '}
                    <span className="text-muted-foreground">
                        We build the same way: websites that look effortless on
                        the surface and carry real craft underneath.
                    </span>
                </p>
                <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                    Amethyst is a digital agency that combines design,
                    technology and creativity. We care about the details people
                    feel but rarely point to: spacing, speed, clarity and access
                    for everyone.
                </p>

                <ul className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
                    {principles.map((principle) => (
                        <li
                            key={principle.title}
                            className="border-t border-border pt-6"
                        >
                            <h3 className="text-lg font-semibold tracking-tight">
                                {principle.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {principle.description}
                            </p>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

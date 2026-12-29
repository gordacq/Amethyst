import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import { formatIndex } from '@/lib/format';

const steps = [
    {
        title: 'Discover',
        description:
            'We talk through your goals, your audience and any constraints, then agree on what the project includes.',
    },
    {
        title: 'Design',
        description:
            'Structure, visual direction and key screens, shared with you for review before anything is built.',
    },
    {
        title: 'Develop',
        description:
            'We build the approved design, test it across devices and refine it with your feedback.',
    },
    {
        title: 'Deliver',
        description:
            'We launch the project and hand over the finished work together with the documentation you need.',
    },
];

export function WorkingApproach() {
    return (
        <section
            aria-labelledby="approach-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container>
                <SectionHeading
                    id="approach-title"
                    eyebrow="How we work"
                    title="From first conversation to delivery."
                    description="Every project is different, so timelines and costs depend on its scope. We agree on both with you at the start, in plain language."
                />

                <ol className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {steps.map((step, index) => (
                        <li
                            key={step.title}
                            className="relative border-t border-border pt-8 before:absolute before:-top-1 before:left-0 before:size-2 before:rounded-full before:bg-brand"
                        >
                            <p className="text-sm text-brand-soft tabular-nums">
                                {formatIndex(index)}
                            </p>
                            <h3 className="mt-3 text-xl font-semibold tracking-tight">
                                {step.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

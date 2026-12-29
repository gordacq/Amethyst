import { ProjectCard } from '@/components/projects/project-card';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import type { Project } from '@/types/content';

type FeaturedWorkProps = {
    projects: Project[];
};

export function FeaturedWork({ projects }: FeaturedWorkProps) {
    if (projects.length === 0) {
        return null;
    }

    const [lead, second, third] = projects;

    return (
        <section
            aria-labelledby="featured-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container>
                <SectionHeading
                    id="featured-title"
                    eyebrow="Featured work"
                    title="The projects we’re proudest of."
                />

                <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-24">
                    {lead ? (
                        <div className="lg:col-span-12">
                            <ProjectCard project={lead} variant="lead" />
                        </div>
                    ) : null}
                    {second ? (
                        <div className="lg:col-span-7">
                            <ProjectCard project={second} />
                        </div>
                    ) : null}
                    {third ? (
                        <div className="lg:col-span-5 lg:mt-24">
                            <ProjectCard project={third} variant="tall" />
                        </div>
                    ) : null}
                </div>
            </Container>
        </section>
    );
}

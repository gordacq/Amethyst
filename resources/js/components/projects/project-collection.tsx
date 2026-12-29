import { ProjectCard } from '@/components/projects/project-card';
import { Container } from '@/components/site/container';
import { SectionHeading } from '@/components/site/section-heading';
import type { Project } from '@/types/content';

type ProjectCollectionProps = {
    projects: Project[];
};

export function ProjectCollection({ projects }: ProjectCollectionProps) {
    if (projects.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="collection-title"
            className="border-t border-border py-24 md:py-32"
        >
            <Container>
                <SectionHeading
                    id="collection-title"
                    eyebrow="Collection"
                    title="All projects."
                />

                <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <li key={project.slug}>
                            <ProjectCard project={project} />
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

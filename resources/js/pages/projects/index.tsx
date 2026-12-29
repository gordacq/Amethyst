import { Head } from '@inertiajs/react';
import { ClosingCta } from '@/components/home/closing-cta';
import { FeaturedWork } from '@/components/projects/featured-work';
import { ProjectCollection } from '@/components/projects/project-collection';
import { ProjectsEmptyState } from '@/components/projects/projects-empty-state';
import { ProjectsHero } from '@/components/projects/projects-hero';
import { projects } from '@/data/projects';

export default function ProjectsIndex() {
    const featured = projects.filter((project) => project.featured).slice(0, 3);
    const collection = projects.filter(
        (project) => !featured.includes(project),
    );

    return (
        <>
            <Head title="Projects">
                <meta
                    name="description"
                    content="Explore the websites, web applications and digital brands designed and built by Amethyst."
                />
            </Head>
            <ProjectsHero />
            {projects.length === 0 ? (
                <ProjectsEmptyState />
            ) : (
                <>
                    <FeaturedWork projects={featured} />
                    <ProjectCollection projects={collection} />
                </>
            )}
            <ClosingCta
                eyebrow="Start a project"
                title="Have something worth building?"
                description="Tell us about your idea on WhatsApp and we’ll tell you honestly whether we’re the right fit."
            />
        </>
    );
}

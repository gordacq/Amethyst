import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { Crystal } from '@/components/home/crystal';
import { cn } from '@/lib/utils';
import type { Project } from '@/types/content';

type ProjectCardVariant = 'lead' | 'default' | 'tall';

type ProjectCardProps = {
    project: Project;
    variant?: ProjectCardVariant;
    className?: string;
};

const coverAspect: Record<ProjectCardVariant, string> = {
    lead: 'aspect-[16/10]',
    default: 'aspect-[16/10]',
    tall: 'aspect-[4/5]',
};

type CoverProps = {
    project: Project;
    className?: string;
};

function Cover({ project, className }: CoverProps) {
    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-2xl border border-border bg-card',
                className,
            )}
        >
            {project.cover ? (
                <img
                    src={project.cover.src}
                    alt={project.cover.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="flex size-full items-end justify-center bg-[radial-gradient(70%_70%_at_50%_30%,rgba(139,92,246,0.18),transparent_70%)]"
                >
                    <Crystal className="h-[85%] w-auto opacity-40" />
                </div>
            )}
            {project.concept ? (
                <span className="absolute top-4 left-4 rounded-full border border-border bg-background/85 px-3 py-1 text-xs tracking-widest text-brand-soft uppercase">
                    Concept Project
                </span>
            ) : null}
        </div>
    );
}

export function ProjectCard({
    project,
    variant = 'default',
    className,
}: ProjectCardProps) {
    const isLead = variant === 'lead';

    return (
        <Link
            href={`/projects/${project.slug}`}
            className={cn(
                'group grid gap-6',
                isLead && 'lg:grid-cols-12 lg:items-center lg:gap-12',
                className,
            )}
        >
            <Cover
                project={project}
                className={cn(coverAspect[variant], isLead && 'lg:col-span-7')}
            />

            <div className={cn(isLead && 'lg:col-span-5')}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-widest text-brand-soft uppercase">
                    <span>{project.category}</span>
                    {project.year ? (
                        <span className="text-muted-foreground">
                            {project.year}
                        </span>
                    ) : null}
                </p>
                <h3
                    className={cn(
                        'mt-3 flex items-start gap-2 font-semibold tracking-tight',
                        isLead ? 'text-3xl md:text-4xl' : 'text-2xl',
                    )}
                >
                    {project.title}
                    <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1.5 size-5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                    {project.summary}
                </p>
                {project.technologies?.length ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                            <li
                                key={technology}
                                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                            >
                                {technology}
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </Link>
    );
}

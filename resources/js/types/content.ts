import type { LucideIcon } from 'lucide-react';

export type ServiceOffering = {
    title: string;
    description: string;
};

export type Service = {
    slug: string;
    title: string;
    summary: string;
    highlights: string[];
    icon: LucideIcon;
    overview: string;
    value: string;
    offerings: ServiceOffering[];
    suitableFor: string[];
};

export type ProjectCover = {
    src: string;
    alt: string;
};

export type Project = {
    slug: string;
    title: string;
    category: string;
    summary: string;
    year?: string;
    technologies?: string[];
    featured?: boolean;
    // Shows a visible "Concept Project" label. Required for any non-client work.
    concept?: boolean;
    cover?: ProjectCover;
};

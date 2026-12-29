import type { LucideIcon } from 'lucide-react';

export type Service = {
    slug: string;
    title: string;
    summary: string;
    highlights: string[];
    icon: LucideIcon;
};

export type Project = {
    slug: string;
    title: string;
    category: string;
    summary: string;
};

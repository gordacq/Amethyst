import { AppWindow, Code, Palette, PenTool } from 'lucide-react';
import type { Service } from '@/types/content';

export const services: Service[] = [
    {
        slug: 'ui-ux-design',
        title: 'UI/UX Design',
        summary:
            'Interfaces with a clear point of view: structure, hierarchy and rhythm that make a product easy to understand and good to use.',
        highlights: [
            'Interface design',
            'Design systems',
            'Prototyping',
            'User flows',
        ],
        icon: PenTool,
    },
    {
        slug: 'website-development',
        title: 'Website Development',
        summary:
            'Fast, responsive websites built on modern technology and tuned for performance, accessibility and search.',
        highlights: ['Responsive builds', 'Performance tuning', 'SEO-ready'],
        icon: Code,
    },
    {
        slug: 'web-applications',
        title: 'Web Applications',
        summary:
            'Custom tools and dashboards built with Laravel and React, from first prototype to maintainable code.',
        highlights: ['Laravel and React', 'Dashboards', 'Integrations'],
        icon: AppWindow,
    },
    {
        slug: 'digital-branding',
        title: 'Digital Branding',
        summary:
            'A visual identity designed to work on screen: logo, colour and type, plus the guidelines that keep them consistent.',
        highlights: ['Visual identity', 'Brand guidelines', 'Digital presence'],
        icon: Palette,
    },
];

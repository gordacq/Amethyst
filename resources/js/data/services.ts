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
        overview:
            'Good interfaces are decided long before the first line of code. We start with structure and flow, then shape the visual language that carries them, so the product feels clear from the first screen.',
        value: 'A design you can review, test and build from, instead of guessing how the finished product will feel.',
        offerings: [
            {
                title: 'Interface design',
                description:
                    'Layouts, components and visual direction for websites and applications.',
            },
            {
                title: 'Design systems',
                description:
                    'A consistent set of colours, type, spacing and components that keeps a product coherent as it grows.',
            },
            {
                title: 'Prototyping',
                description:
                    'Clickable prototypes to review flows and decisions before development starts.',
            },
            {
                title: 'User flows and structure',
                description:
                    'Page structure and navigation planned around what your visitors need to do.',
            },
        ],
        suitableFor: [
            'New websites and products',
            'Redesigns of an existing interface',
            'Teams that need a design system',
        ],
    },
    {
        slug: 'website-development',
        title: 'Website Development',
        summary:
            'Fast, responsive websites built on modern technology and tuned for performance, accessibility and search.',
        highlights: ['Responsive builds', 'Performance tuning', 'SEO-ready'],
        icon: Code,
        overview:
            'We build fast, responsive websites on modern tooling. Performance, accessibility and search-friendly markup are part of the build, not extras added at the end.',
        value: 'A website that loads quickly, works on every screen and is straightforward to maintain.',
        offerings: [
            {
                title: 'Responsive websites',
                description:
                    'Layouts that adapt cleanly from large desktops to small phones.',
            },
            {
                title: 'Performance optimisation',
                description:
                    'Optimised images, efficient code and attention to loading behaviour, for new builds and for existing sites.',
            },
            {
                title: 'SEO foundations',
                description:
                    'Semantic markup, meta information, a sitemap and a sensible page structure.',
            },
            {
                title: 'Accessibility',
                description:
                    'Keyboard navigation, readable contrast and proper labelling.',
            },
        ],
        suitableFor: [
            'Business and portfolio websites',
            'Landing pages',
            'Improving an existing website',
        ],
    },
    {
        slug: 'web-applications',
        title: 'Web Applications',
        summary:
            'Custom tools and dashboards built with Laravel and React, from first prototype to maintainable code.',
        highlights: ['Laravel and React', 'Dashboards', 'Integrations'],
        icon: AppWindow,
        overview:
            'For products that need more than pages: dashboards, internal tools and custom workflows. We build them with Laravel and React so the code stays structured and maintainable.',
        value: 'A custom tool shaped around how you work, instead of a workaround built from generic software.',
        offerings: [
            {
                title: 'Custom web applications',
                description:
                    'Application logic, data and interface built together for a specific purpose.',
            },
            {
                title: 'Dashboards and admin tools',
                description:
                    'Clear views of your data and the controls to manage it.',
            },
            {
                title: 'Integrations and APIs',
                description:
                    'Connecting your application with other services and data sources.',
            },
            {
                title: 'Authentication and roles',
                description:
                    'Secure sign-in and permissions, when the project needs them.',
            },
        ],
        suitableFor: [
            'Internal tools and dashboards',
            'Prototypes and first versions',
            'Replacing manual workflows',
        ],
    },
    {
        slug: 'digital-branding',
        title: 'Digital Branding',
        summary:
            'A visual identity designed to work on screen: logo, colour and type, plus the guidelines that keep them consistent.',
        highlights: ['Visual identity', 'Brand guidelines', 'Digital presence'],
        icon: Palette,
        overview:
            'A brand has to work on screens first. We design a visual identity that stays consistent across your website, social profiles and other digital materials.',
        value: 'A recognisable, coherent presence, backed by guidelines so anyone on your team can apply it correctly.',
        offerings: [
            {
                title: 'Visual identity',
                description: 'Logo, colour palette and typography.',
            },
            {
                title: 'Brand guidelines',
                description:
                    'Documented rules for using the identity consistently.',
            },
            {
                title: 'Digital assets',
                description:
                    'Visuals for social profiles and other digital channels.',
            },
            {
                title: 'Website alignment',
                description:
                    'Applying the identity coherently across your website.',
            },
        ],
        suitableFor: [
            'New businesses and personal brands',
            'Rebrands',
            'Brands moving online',
        ],
    },
];

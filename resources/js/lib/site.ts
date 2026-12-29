export type SiteLink = {
    title: string;
    href: string;
};

export const siteConfig = {
    name: 'Amethyst',
    tagline: 'Beyond the Ordinary.',
    description:
        'We combine design, technology and creativity to build meaningful digital products.',
} as const;

export const navLinks: SiteLink[] = [
    { title: 'Home', href: '/' },
    { title: 'Services', href: '/services' },
    { title: 'Projects', href: '/projects' },
    { title: 'About', href: '/about' },
];

// The number is read from VITE_WHATSAPP_NUMBER in .env, never hardcoded.
// Use international format, digits only (e.g. 628123456789).
function buildWhatsappUrl(rawNumber: unknown): string | null {
    if (typeof rawNumber !== 'string') {
        return null;
    }

    const digits = rawNumber.replace(/\D/g, '');

    if (digits === '') {
        return null;
    }

    const message = encodeURIComponent(
        'Hi Amethyst, I would like to talk about a project.',
    );

    return `https://wa.me/${digits}?text=${message}`;
}

// null until a number is configured. All Contact UI is hidden while it is null.
export const whatsappUrl: string | null = buildWhatsappUrl(
    import.meta.env.VITE_WHATSAPP_NUMBER,
);

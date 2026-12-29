import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { Brand } from '@/components/site/brand';
import { Container } from '@/components/site/container';
import { navLinks, siteConfig, whatsappUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

const linkClass =
    'text-sm text-muted-foreground transition-colors hover:text-foreground';

const headingClass =
    'text-xs font-medium tracking-widest text-muted-foreground uppercase';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-border">
            <Container
                className={cn(
                    'grid gap-12 py-16',
                    whatsappUrl
                        ? 'md:grid-cols-[1.5fr_1fr_1fr]'
                        : 'md:grid-cols-[1.5fr_1fr]',
                )}
            >
                <div className="space-y-4">
                    <Brand />
                    <p className="text-sm font-medium text-brand-soft">
                        {siteConfig.tagline}
                    </p>
                    <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                        {siteConfig.description}
                    </p>
                </div>

                <nav aria-label="Footer">
                    <h2 className={headingClass}>Explore</h2>
                    <ul className="mt-4 space-y-3">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className={linkClass}>
                                    {link.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {whatsappUrl ? (
                    <div>
                        <h2 className={headingClass}>Contact</h2>
                        <p className="mt-4 text-sm text-muted-foreground">
                            Have a project in mind?
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-soft transition-colors hover:text-foreground"
                        >
                            Chat on WhatsApp
                            <ArrowUpRight
                                aria-hidden="true"
                                className="size-4"
                            />
                            <span className="sr-only">
                                (opens in a new tab)
                            </span>
                        </a>
                    </div>
                ) : null}
            </Container>

            <div className="border-t border-border">
                <Container className="py-6 text-xs text-muted-foreground">
                    &copy; {year} {siteConfig.name}. All rights reserved.
                </Container>
            </div>
        </footer>
    );
}

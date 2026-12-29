import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '@/components/site/brand';
import { Container } from '@/components/site/container';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { navLinks, whatsappUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

function isActive(href: string, currentUrl: string): boolean {
    const path = currentUrl.split('?')[0];

    if (href === '/') {
        return path === '/';
    }

    return path === href || path.startsWith(`${href}/`);
}

type ContactButtonProps = {
    href: string;
    className?: string;
    onNavigate?: () => void;
};

function ContactButton({ href, className, onNavigate }: ContactButtonProps) {
    return (
        <Button asChild className={className}>
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us on WhatsApp (opens in a new tab)"
                onClick={onNavigate}
            >
                Contact
                <ArrowUpRight aria-hidden="true" />
            </a>
        </Button>
    );
}

export function Navbar() {
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background">
            <Container className="flex h-16 items-center justify-between gap-6">
                <Brand />

                <nav aria-label="Primary" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {navLinks.map((link) => {
                            const active = isActive(link.href, url);

                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={cn(
                                            'relative rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground',
                                            active
                                                ? 'text-foreground after:absolute after:inset-x-3 after:-bottom-px after:h-px after:bg-brand'
                                                : 'text-muted-foreground',
                                        )}
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    {whatsappUrl ? (
                        <ContactButton
                            href={whatsappUrl}
                            className="hidden md:inline-flex"
                        />
                    ) : null}

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                aria-label="Open menu"
                            >
                                <Menu aria-hidden="true" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="p-6">
                            <SheetTitle className="sr-only">Menu</SheetTitle>
                            <SheetDescription className="sr-only">
                                Site navigation
                            </SheetDescription>
                            <nav aria-label="Mobile" className="mt-10">
                                <ul className="flex flex-col gap-1">
                                    {navLinks.map((link) => {
                                        const active = isActive(link.href, url);

                                        return (
                                            <li key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    onClick={closeMenu}
                                                    aria-current={
                                                        active
                                                            ? 'page'
                                                            : undefined
                                                    }
                                                    className={cn(
                                                        'block rounded-md px-3 py-3 text-lg transition-colors hover:text-foreground',
                                                        active
                                                            ? 'text-foreground'
                                                            : 'text-muted-foreground',
                                                    )}
                                                >
                                                    {link.title}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                            {whatsappUrl ? (
                                <ContactButton
                                    href={whatsappUrl}
                                    className="mt-8 w-full"
                                    onNavigate={closeMenu}
                                />
                            ) : null}
                        </SheetContent>
                    </Sheet>
                </div>
            </Container>
        </header>
    );
}

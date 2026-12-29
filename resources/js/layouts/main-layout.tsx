import type { PropsWithChildren } from 'react';
import { Footer } from '@/components/site/footer';
import { Navbar } from '@/components/site/navbar';

export default function MainLayout({ children }: PropsWithChildren) {
    return (
        <div className="relative isolate flex min-h-svh flex-col bg-background text-foreground">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
            >
                Skip to content
            </a>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,92,246,0.16),transparent_70%)]"
            />

            <Navbar />
            <main id="main" className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}

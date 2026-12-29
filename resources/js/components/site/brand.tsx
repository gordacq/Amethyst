import { Link } from '@inertiajs/react';
import { Gem } from 'lucide-react';
import { siteConfig } from '@/lib/site';

type BrandProps = {
    onNavigate?: () => void;
};

export function Brand({ onNavigate }: BrandProps) {
    return (
        <Link
            href="/"
            onClick={onNavigate}
            aria-label={`${siteConfig.name} home`}
            className="group inline-flex items-center gap-2 rounded-md font-semibold tracking-tight"
        >
            <Gem
                aria-hidden="true"
                className="size-5 text-brand-soft transition-colors group-hover:text-brand"
            />
            <span className="text-lg">{siteConfig.name}</span>
        </Link>
    );
}

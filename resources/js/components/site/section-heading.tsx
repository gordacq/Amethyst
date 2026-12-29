import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
    id?: string;
    eyebrow: string;
    title: ReactNode;
    description?: string;
    className?: string;
};

export function SectionHeading({
    id,
    eyebrow,
    title,
    description,
    className,
}: SectionHeadingProps) {
    return (
        <div className={cn('max-w-2xl', className)}>
            <p className="text-sm font-medium tracking-widest text-brand-soft uppercase">
                {eyebrow}
            </p>
            <h2
                id={id}
                className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl"
            >
                {title}
            </h2>
            {description ? (
                <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                    {description}
                </p>
            ) : null}
        </div>
    );
}

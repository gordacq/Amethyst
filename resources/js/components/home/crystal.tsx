import { useId } from 'react';

type CrystalProps = {
    className?: string;
};

export function Crystal({ className }: CrystalProps) {
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const halo = `${uid}-halo`;
    const base = `${uid}-base`;
    const fade = `${uid}-fade`;
    const faceLeft = `${uid}-face-left`;
    const faceCenter = `${uid}-face-center`;
    const faceRight = `${uid}-face-right`;
    const topLeft = `${uid}-top-left`;
    const topCenter = `${uid}-top-center`;
    const topRight = `${uid}-top-right`;
    const crystal = `${uid}-crystal`;

    return (
        <svg
            viewBox="0 0 480 520"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={className}
        >
            <defs>
                <radialGradient id={halo} cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.38" />
                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={base} cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#09070d" stopOpacity="0" />
                    <stop offset="1" stopColor="#09070d" stopOpacity="1" />
                </linearGradient>
                <linearGradient id={faceLeft} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#6d28d9" />
                    <stop offset="1" stopColor="#2e1065" />
                </linearGradient>
                <linearGradient id={faceCenter} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#c4b5fd" />
                    <stop offset="0.45" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#4c1d95" />
                </linearGradient>
                <linearGradient id={faceRight} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7c3aed" />
                    <stop offset="1" stopColor="#2e1065" />
                </linearGradient>
                <linearGradient id={topLeft} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#a78bfa" />
                    <stop offset="1" stopColor="#6d28d9" />
                </linearGradient>
                <linearGradient id={topCenter} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ede9fe" />
                    <stop offset="1" stopColor="#a78bfa" />
                </linearGradient>
                <linearGradient id={topRight} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#5b21b6" />
                </linearGradient>

                <g
                    id={crystal}
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    strokeLinejoin="round"
                >
                    <polygon
                        points="240,40 170,170 215,185"
                        fill={`url(#${topLeft})`}
                    />
                    <polygon
                        points="240,40 215,185 265,185"
                        fill={`url(#${topCenter})`}
                    />
                    <polygon
                        points="240,40 265,185 310,170"
                        fill={`url(#${topRight})`}
                    />
                    <polygon
                        points="170,170 215,185 215,430 170,415"
                        fill={`url(#${faceLeft})`}
                    />
                    <polygon
                        points="215,185 265,185 265,430 215,430"
                        fill={`url(#${faceCenter})`}
                    />
                    <polygon
                        points="265,185 310,170 310,415 265,430"
                        fill={`url(#${faceRight})`}
                    />
                    <polygon
                        points="226,200 238,200 238,405 226,415"
                        fill="#ffffff"
                        fillOpacity="0.1"
                        stroke="none"
                    />
                </g>
            </defs>

            <circle cx="240" cy="250" r="230" fill={`url(#${halo})`} />
            <ellipse
                cx="240"
                cy="440"
                rx="190"
                ry="26"
                fill={`url(#${base})`}
            />

            <use
                href={`#${crystal}`}
                opacity="0.85"
                transform="translate(-14 182) scale(0.6) rotate(-20 240 430)"
            />
            <use
                href={`#${crystal}`}
                opacity="0.85"
                transform="translate(240 230) scale(0.5) rotate(22 240 430)"
            />
            <use href={`#${crystal}`} />

            <rect y="350" width="480" height="170" fill={`url(#${fade})`} />
        </svg>
    );
}

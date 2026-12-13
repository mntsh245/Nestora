import React from "react";

const FORMULAS = [
    { t: "E = mc²", c: "left-[10%] top-[3%] text-4xl -rotate-6" },
    { t: "F = G·m₁m₂ / r²", c: "right-[34%] top-[1.5%] text-2xl rotate-2 hidden md:block" },
    { t: "a² + b² = c²", c: "left-[4%] top-[46%] text-2xl rotate-3 hidden lg:block" },
    { t: "v = u + at", c: "right-[6%] top-[38%] text-3xl -rotate-3 hidden md:block" },
    { t: "sin²θ + cos²θ = 1", c: "left-[30%] bottom-[2%] text-2xl -rotate-2 hidden md:block" },
    { t: "∫ x dx = x²/2 + C", c: "right-[26%] bottom-[16%] text-2xl rotate-1 hidden xl:block" },
];

/** Purely decorative. Sits behind the content, ignores the mouse and is hidden from screen readers. */
export function StudyDecor() {
    return (
        <div aria-hidden className="rs-decor">
            {/* Optional: put a public-domain photo at /public/einstein.png and it fades in here. */}
            <div className="rs-einstein" />

            {FORMULAS.map((f) => (
                <span key={f.t} className={`rs-formula ${f.c}`}>{f.t}</span>
            ))}

            {/* Pencil */}
            <svg className="absolute -right-6 top-10 hidden w-64 rotate-[-24deg] sm:block" viewBox="0 0 260 40">
                <polygon points="40,4 40,36 8,20" fill="#f1d6a8" />
                <polygon points="8,20 17,15.5 17,24.5" fill="#3a3f55" />
                <rect x="40" y="4" width="170" height="32" fill="#f6c324" />
                <rect x="40" y="4" width="170" height="8" fill="#fbd95c" />
                <rect x="40" y="28" width="170" height="8" fill="#d9a40f" />
                <rect x="210" y="4" width="14" height="32" fill="#aab2c5" />
                <rect x="224" y="4" width="28" height="32" rx="6" fill="#f08a9b" />
            </svg>

            {/* Eraser with crumbs */}
            <svg className="absolute bottom-6 left-[8%] hidden w-28 rotate-[-9deg] sm:block" viewBox="0 0 120 64">
                <rect x="2" y="8" width="116" height="48" rx="9" fill="#f7b6c2" />
                <rect x="46" y="8" width="72" height="48" rx="9" fill="#3b6fe0" />
                <rect x="46" y="8" width="20" height="48" fill="#3b6fe0" />
                <circle cx="14" cy="60" r="3" fill="#f7b6c2" /><circle cx="26" cy="62" r="2" fill="#f7b6c2" />
            </svg>

            {/* Sharpener with a curl of shavings */}
            <svg className="absolute bottom-7 left-[30%] hidden w-24 rotate-6 md:block" viewBox="0 0 100 70">
                <polygon points="6,52 92,52 92,20 52,8 6,24" fill="#9aa4b8" />
                <polygon points="6,24 52,8 92,20 52,30" fill="#c3cad9" />
                <circle cx="62" cy="36" r="7" fill="#14183a" />
                <rect x="26" y="30" width="22" height="4" fill="#14183a" opacity=".55" />
                <path d="M8 62 q10 -16 20 0 t20 0 t20 0" fill="none" stroke="#f1d6a8" strokeWidth="4" strokeLinecap="round" />
            </svg>

            {/* Apple tree with one falling apple */}
            <svg className="absolute bottom-0 right-3 hidden w-52 xl:block" viewBox="0 0 220 270">
                <rect x="100" y="130" width="22" height="120" rx="4" fill="#8a5a2b" />
                <path d="M110 170 L72 132 M112 160 L152 120" stroke="#8a5a2b" strokeWidth="8" strokeLinecap="round" />
                <circle cx="110" cy="76" r="62" fill="#3f9b5b" />
                <circle cx="64" cy="104" r="40" fill="#4aa965" />
                <circle cx="158" cy="102" r="42" fill="#4aa965" />
                <circle cx="110" cy="52" r="34" fill="#58b774" />
                <g fill="#e5484d">
                    <circle cx="78" cy="88" r="8" /><circle cx="140" cy="70" r="8" />
                    <circle cx="112" cy="116" r="8" /><circle cx="166" cy="116" r="8" />
                </g>
                <g className="rs-fall">
                    <circle cx="58" cy="124" r="9" fill="#e5484d" />
                    <path d="M58 115 q2 -7 7 -8" stroke="#2f7a45" strokeWidth="3" fill="none" strokeLinecap="round" />
                </g>
                <ellipse cx="110" cy="254" rx="86" ry="10" fill="#4aa965" opacity=".55" />
            </svg>
        </div>
    );
}
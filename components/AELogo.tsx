"use client";

import { motion } from "motion/react";

const PATHS = [
  // A aur neeche wali bar
  "M1 233 L81 28 C90 9 103 0 121 0 C143 0 158 9 166 34 L226 183 H360 L339 233 H185 L122 73 L79 183 H150 L170 233 Z",
  // E ki upar aur beech wali bar
  "M147 0 C157 6 163 13 167 23 L214 138 H339 L360 89 H213 L197 49 H338 L359 0 Z",
];

/** sirf AE mark. draw = true: banta hua dikhega */
export default function AELogo({ draw = false }: { draw?: boolean }) {
  return (
    <svg viewBox="-3 -3 366 240" className="h-full w-full overflow-visible" role="img" aria-label="Axepert Exhibits">
      {PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="#fff"
          stroke="#fff"
          strokeWidth={1.5}
          strokeLinejoin="round"
          initial={draw ? { pathLength: 0, fillOpacity: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, fillOpacity: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1.5, delay: 0.2 + i * 0.25, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 0.2, delay: 0.2 + i * 0.25 },
            fillOpacity: { duration: 0.8, delay: 1.5 + i * 0.15, ease: "easeInOut" },
          }}
        />
      ))}
    </svg>
  );
}

const NAME = "AXEPERT EXHIBITS";

/** naam sirf loader mein dikhta hai */
export function AEName() {
  return (
    <svg viewBox="0 0 360 40" className="w-full" aria-hidden="true">
      <text x="1" y="32" fill="#fff" fontSize="36" fontWeight="500" letterSpacing="2"
        textLength="358" lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: "'Arial Narrow', 'Roboto Condensed', Arial, sans-serif" }}>
        {NAME.split("").map((ch, i) => (
          <motion.tspan key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.8 + i * 0.05, duration: 0.4 }}>
            {ch}
          </motion.tspan>
        ))}
      </text>
    </svg>
  );
}
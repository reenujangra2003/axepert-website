"use client";

import { useEffect, useState } from "react";

// Har cube ki outline, image ko 1920 x 1920 maan kar.
// Order = girne ka order (neeche wala pehle)
const CUBES = [
  "541,1415 555,1400 578,1398 840,1460 860,1485 880,1612 800,1860 785,1878 765,1880 500,1817 482,1795 461,1665 463,1650",
  "676,1135 695,1123 938,1072 964,1088 1084,1295 1084,1318 1018,1495 998,1512 868,1538 859,1485 839,1461 657,1418 606,1340 606,1322",
  "1280,995 1302,983 1565,988 1583,1005 1664,1180 1662,1198 1596,1415 1575,1432 1310,1428 1288,1410 1208,1235 1208,1218",
  "303,873 318,862 335,862 602,900 620,920 658,1075 592,1315 575,1332 557,1334 290,1295 270,1272 234,1125 236,1110",
  "1340,492 1362,483 1382,490 1490,576 1668,734 1676,756 1670,775 1490,985 1465,994 1448,988 1338,900 1160,744 1152,720 1158,702",
  "686,448 710,440 928,472 946,486 1068,655 1070,680 942,902 915,913 700,882 680,868 558,698 556,675",
  "1363,42 1388,32 1408,38 1638,188 1668,232 1670,262 1515,492 1495,503 1472,500 1242,350 1208,302 1208,280",
];

// dikhne ka order: cube no. 2 (index 1) cube no. 1 ke peeche hai
const DRAW = [1, 0, 2, 3, 4, 5, 6];

// "x,y" points (1920 wale) -> CSS clip-path (%)
const clip = (points: string) =>
  `polygon(${points
    .split(" ")
    .map((p) => p.split(",").map((n) => `${(Number(n) / 19.2).toFixed(2)}%`).join(" "))
    .join(", ")})`;

type Props = { src?: string; className?: string };

export default function CubeStack({ src = "/images/about-hero.png", className = "" }: Props) {
  const [start, setStart] = useState(false);

  // image load hote hi shuru, taaki beech mein atke nahi
  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.decode().catch(() => {}).then(() => setStart(true));
  }, [src]);

  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <style>{`
        .cube { opacity: 0; will-change: transform, opacity; }
        .cube.go { animation: cube-drop 1.8s cubic-bezier(.22,1,.36,1) both; }
        .cube-float { animation: cube-float 5s ease-in-out infinite; will-change: transform; }
        @keyframes cube-drop {
          from { transform: translate3d(0, -70%, 0); opacity: 0; }
          35%  { opacity: 1; }
          to   { transform: translate3d(0, 0, 0); opacity: 1; }
        }
        @keyframes cube-float { 50% { transform: translate3d(0, -1.2%, 0); } }
        @media (prefers-reduced-motion: reduce) {
          .cube, .cube.go { animation: none; opacity: 1; }
          .cube-float { animation: none; }
        }
      `}</style>

      {DRAW.map((i) => (
        <div key={i} className={`cube absolute inset-0 ${start ? "go" : ""}`} style={{ animationDelay: `${i * 0.28}s` }}>
          {/* girne ke baad halka sa tairta hai */}
          <div className="cube-float absolute inset-0" style={{ animationDelay: `${3.6 + i * 0.3}s` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full" style={{ clipPath: clip(CUBES[i]) }} />
          </div>
        </div>
      ))}
    </div>
  );
}
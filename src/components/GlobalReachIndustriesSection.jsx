import React, { useState } from 'react';
import {
  HeartPulse,
  Briefcase,
  GraduationCap,
  Landmark,
  UtensilsCrossed,
  Factory,
  Newspaper,
  HandHeart,
  ShoppingBag,
  Cpu,
  MapPin
} from 'lucide-react';

// Exact equirectangular coordinates matching /images/world-map-dots.svg (lon: -170..180, lat: -55..78)
const GLOBAL_COUNTRIES = [
  {
    name: 'India',
    code: 'IN',
    flag: '/images/flags/in.svg',
    region: 'South Asia · HQ',
    x: 71.11,
    y: 42.78,
    svgX: 711.1,
    svgY: 213.9,
    isHub: true
  },
  {
    name: 'Canada',
    code: 'CA',
    flag: '/images/flags/ca.svg',
    region: 'North America',
    x: 18.2,
    y: 16.47,
    svgX: 182.0,
    svgY: 82.3
  },
  {
    name: 'USA',
    code: 'US',
    flag: '/images/flags/us.svg',
    region: 'North America',
    x: 20.43,
    y: 28.72,
    svgX: 204.3,
    svgY: 143.6
  },
  {
    name: 'UK',
    code: 'UK',
    flag: '/images/flags/gb.svg',
    region: 'Europe',
    x: 47.86,
    y: 17.67,
    svgX: 478.6,
    svgY: 88.3
  },
  {
    name: 'Bahrain',
    code: 'BH',
    flag: '/images/flags/bh.svg',
    region: 'Middle East',
    x: 63.01,
    y: 38.95,
    svgX: 630.1,
    svgY: 194.7
  },
  {
    name: 'UAE',
    code: 'AE',
    flag: '/images/flags/ae.svg',
    region: 'Middle East',
    x: 64.14,
    y: 40.6,
    svgX: 641.4,
    svgY: 203.0
  },
  {
    name: 'Singapore',
    code: 'SG',
    flag: '/images/flags/sg.svg',
    region: 'South East Asia',
    x: 78.23,
    y: 57.63,
    svgX: 782.3,
    svgY: 288.2
  },
  {
    name: 'Australia',
    code: 'AU',
    flag: '/images/flags/au.svg',
    region: 'Asia-Pacific',
    x: 86.8,
    y: 77.67,
    svgX: 868.0,
    svgY: 388.3
  }
];

// 10 core industries arranged in a 5 columns x 2 rows grid
const INDUSTRIES_GRID = [
  {
    id: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    icon: HeartPulse
  },
  {
    id: 'consulting',
    name: 'Consulting',
    icon: Briefcase
  },
  {
    id: 'education',
    name: 'Education',
    icon: GraduationCap
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    icon: Landmark
  },
  {
    id: 'food-beverages',
    name: 'Food & Beverages',
    icon: UtensilsCrossed
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory
  },
  {
    id: 'media-publishing',
    name: 'Media & Publishing',
    icon: Newspaper
  },
  {
    id: 'non-profit',
    name: 'Non-Profit',
    icon: HandHeart
  },
  {
    id: 'retail',
    name: 'Retail',
    icon: ShoppingBag
  },
  {
    id: 'software-technology',
    name: 'Software & Technology',
    icon: Cpu
  }
];

const INDIA_HUB = GLOBAL_COUNTRIES[0];

// Smooth quadratic Bezier arc from India hub to each destination country
function getArcPath(dest) {
  const mx = (INDIA_HUB.svgX + dest.svgX) / 2;
  const my = (INDIA_HUB.svgY + dest.svgY) / 2;
  const dist = Math.hypot(dest.svgX - INDIA_HUB.svgX, dest.svgY - INDIA_HUB.svgY);
  const lift = Math.min(dist * 0.24, 95);
  return `M ${INDIA_HUB.svgX} ${INDIA_HUB.svgY} Q ${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${dest.svgX} ${dest.svgY}`;
}

export default function GlobalReachIndustriesSection() {
  const [activeCode, setActiveCode] = useState('IN');

  return (
    <section
      id="industries"
      className="relative w-full min-h-[60vh] min-h-[60dvh] flex items-center bg-[#0C1424] text-white border-t border-b border-white/[0.08] py-8 sm:py-9 lg:py-10 overflow-hidden select-none"
    >
      {/* Subtle deep ambient glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 w-[420px] h-[420px] rounded-full bg-[#EAB308]/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-1/4 w-[420px] h-[420px] rounded-full bg-blue-500/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* ================= LEFT COLUMN: DOT-MATRIX WORLD MAP WITH PINS ================= */}
          <div className="lg:col-span-6 w-full">
            {/* Floating Dot-Matrix World Map directly on Dark Midnight Canvas */}
            <div className="relative w-full max-w-[620px] mx-auto aspect-[2/1] overflow-visible">
              {/* Staggered Halftone Dot-Matrix World Map */}
              <img
                src="/images/world-map-dots.svg"
                alt="Dot-matrix world map showing countries Alphasure serves"
                className="w-full h-full object-contain block pointer-events-none select-none opacity-95"
                loading="lazy"
              />

              {/* Curved Glowing Connection Arcs from India Hub */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 1000 500"
                fill="none"
                aria-hidden="true"
              >
                {GLOBAL_COUNTRIES.filter((c) => !c.isHub).map((country) => {
                  const isHighlighted = activeCode === country.code || activeCode === 'IN';
                  return (
                    <path
                      key={country.code}
                      d={getArcPath(country)}
                      stroke="#EAB308"
                      strokeWidth={activeCode === country.code ? '2' : '1.15'}
                      strokeDasharray="4 4"
                      strokeOpacity={isHighlighted ? (activeCode === country.code ? 0.9 : 0.35) : 0.14}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Glowing Country Pins */}
              {GLOBAL_COUNTRIES.map((country) => {
                const isActive = activeCode === country.code;
                const tooltipAlign =
                  country.x > 78
                    ? 'right-0 translate-x-1'
                    : country.x < 22
                      ? 'left-0 -translate-x-1'
                      : 'left-1/2 -translate-x-1/2';

                return (
                  <button
                    key={country.code}
                    type="button"
                    onMouseEnter={() => setActiveCode(country.code)}
                    onFocus={() => setActiveCode(country.code)}
                    onClick={() => setActiveCode(country.code)}
                    aria-label={`${country.name} (${country.region})`}
                    style={{
                      left: `${country.x}%`,
                      top: `${country.y}%`,
                      minHeight: 'unset'
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 p-1.5 cursor-pointer focus:outline-none transition-transform duration-200 ${
                      isActive ? 'z-30 scale-110' : 'z-20 hover:z-30 hover:scale-110'
                    }`}
                  >
                    {/* Pulsing Orange Radar Ring */}
                    <span
                      className={`absolute inset-0 m-auto rounded-full bg-[#EAB308] pointer-events-none ${
                        isActive
                          ? 'w-7 h-7 opacity-40 animate-ping'
                          : 'w-5 h-5 opacity-25'
                      }`}
                    />

                    {/* Pin Marker */}
                    <span
                      className={`relative flex items-center justify-center rounded-full border-2 border-[#0C1424] shadow-[0_0_14px_rgba(234, 179, 8,0.75)] transition-all duration-200 ${
                        isActive
                          ? 'w-5 h-5 bg-[#EAB308] ring-2 ring-white/80'
                          : 'w-3.5 h-3.5 bg-[#EAB308] group-hover:w-4 group-hover:h-4'
                      }`}
                    >
                      <MapPin
                        className={`text-white transition-opacity duration-200 ${
                          isActive ? 'w-3 h-3 opacity-100' : 'w-2 h-2 opacity-0'
                        }`}
                      />
                    </span>

                    {/* Floating Flag + Name Tooltip */}
                    <span
                      className={`pointer-events-none absolute bottom-full mb-2.5 ${tooltipAlign} inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white text-[#0B192C] text-[11px] font-extrabold whitespace-nowrap shadow-2xl border border-white/20 transition-all duration-200 ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                      }`}
                    >
                      <img
                        src={country.flag}
                        alt=""
                        className="w-4 h-3 rounded-[2px] object-cover shrink-0 shadow-sm"
                      />
                      <span>{country.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: HEADING + 5x2 INDUSTRIES GRID + REFERENCE-STYLE STATS ================= */}
          <div className="lg:col-span-6 w-full flex flex-col">
            {/* Heading */}
            <h2 className="font-sans font-extrabold text-white tracking-[-0.022em] leading-[1.15] text-xl sm:text-3xl lg:text-[29px] xl:text-[36px] text-center lg:text-left">
              <span className="block lg:whitespace-nowrap">
                Across Industries. Across Borders.
              </span>
              <span className="block text-[#EAB308] mt-0.5">
                One Trusted Partner.
              </span>
            </h2>

            {/* 5 Columns x 2 Rows Industries Grid (Clean Icon + Label, No Containers) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-5 gap-y-5 sm:gap-x-7 sm:gap-y-6 mt-5 sm:mt-6">
              {INDUSTRIES_GRID.map((industry) => {
                const IconComp = industry.icon;
                return (
                  <div
                    key={industry.id}
                    className="group flex flex-col items-center justify-start text-center gap-2 hover:-translate-y-1 transition-transform duration-200"
                  >
                    <IconComp
                      className="w-6 h-6 sm:w-7 sm:h-7 text-slate-400 group-hover:text-slate-200 group-hover:scale-110 transition-all duration-200 shrink-0"
                      strokeWidth={1.9}
                    />
                    <span className="text-[11.5px] sm:text-xs font-bold text-slate-100 group-hover:text-white leading-snug">
                      {industry.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Key Metrics Styled Directly After Reference Theme (Orange Top Bar + Bold White Stat) */}
            <div className="flex flex-wrap items-start justify-center lg:justify-start gap-12 sm:gap-16 lg:gap-20 mt-6 sm:mt-7 pt-5 sm:pt-6 border-t border-white/[0.08]">
              {/* Stat 1: 100+ People */}
              <div className="flex flex-col items-center lg:items-start">
                <span
                  className="w-12 h-[3.5px] rounded-full bg-[#EAB308] mb-2.5"
                  aria-hidden="true"
                />
                <div className="text-4xl sm:text-5xl xl:text-[52px] font-extrabold text-white tracking-tight leading-none">
                  100+
                </div>
                <div className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-200 mt-2">
                  People
                </div>
              </div>

              {/* Stat 2: 11+ Years in Business */}
              <div className="flex flex-col items-center lg:items-start">
                <span
                  className="w-12 h-[3.5px] rounded-full bg-[#EAB308] mb-2.5"
                  aria-hidden="true"
                />
                <div className="text-4xl sm:text-5xl xl:text-[52px] font-extrabold text-white tracking-tight leading-none">
                  11+
                </div>
                <div className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-200 mt-2">
                  Years in Business
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

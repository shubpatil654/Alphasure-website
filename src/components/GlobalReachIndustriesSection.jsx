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
  Users,
  Award,
  MapPin
} from 'lucide-react';

// Exact equirectangular coordinates matching /images/world-map.svg (lon: -170..180, lat: -55..78)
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

// 10 core industries from "Industries we serve" arranged in a 5 columns x 2 rows grid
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
      className="relative w-full bg-[#FAF7F2] border-t border-b border-[#ECE2D3] py-12 sm:py-16 lg:py-20 overflow-hidden select-none"
    >
      {/* Subtle ambient warmth */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FA5A16]/[0.05] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-500/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* ================= LEFT COLUMN: INTERACTIVE WORLD MAP WITH PINS ================= */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-white rounded-3xl border border-slate-200/85 shadow-[0_18px_45px_-18px_rgba(11,25,44,0.1)] p-4 sm:p-6">
              {/* World Map Canvas (2:1 Natural Earth Equirectangular Aspect Ratio) */}
              <div className="relative w-full aspect-[2/1] rounded-2xl bg-[#F8FAFC] border border-slate-100 overflow-visible">
                {/* Base Vector World Map */}
                <img
                  src="/images/world-map.svg"
                  alt="World map showing countries Alphasure serves"
                  className="w-full h-full object-contain block pointer-events-none select-none opacity-95"
                  loading="lazy"
                />

                {/* Curved Connection Arcs from India Hub */}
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
                        stroke="#FA5A16"
                        strokeWidth={activeCode === country.code ? '2' : '1.2'}
                        strokeDasharray="4 4"
                        strokeOpacity={isHighlighted ? (activeCode === country.code ? 0.85 : 0.35) : 0.16}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </svg>

                {/* Country Pins */}
                {GLOBAL_COUNTRIES.map((country) => {
                  const isActive = activeCode === country.code;
                  // Keep tooltip cleanly inside horizontal bounds near map edges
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
                      {/* Pulsing Radar Ring */}
                      <span
                        className={`absolute inset-0 m-auto rounded-full bg-[#FA5A16] pointer-events-none ${
                          isActive
                            ? 'w-7 h-7 opacity-30 animate-ping'
                            : 'w-5 h-5 opacity-20'
                        }`}
                      />

                      {/* Pin Dot / Marker */}
                      <span
                        className={`relative flex items-center justify-center rounded-full border-2 border-white shadow-md transition-all duration-200 ${
                          isActive
                            ? 'w-5 h-5 bg-[#FA5A16] ring-2 ring-[#FA5A16]/40'
                            : 'w-3.5 h-3.5 bg-[#FA5A16] group-hover:w-4 group-hover:h-4'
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
                        className={`pointer-events-none absolute bottom-full mb-2 ${tooltipAlign} inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B192C] text-white text-[11px] font-bold whitespace-nowrap shadow-xl border border-white/10 transition-all duration-200 ${
                          isActive
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                        }`}
                      >
                        <img
                          src={country.flag}
                          alt=""
                          className="w-4 h-3 rounded-[2px] object-cover shrink-0"
                        />
                        <span>{country.name}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive 8-Country Flag Pills Below Map */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-4 border-t border-slate-100">
                {GLOBAL_COUNTRIES.map((country) => {
                  const isActive = activeCode === country.code;
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onMouseEnter={() => setActiveCode(country.code)}
                      onClick={() => setActiveCode(country.code)}
                      style={{ minHeight: 'unset' }}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#FFF4EC] border-[#FA5A16] shadow-sm'
                          : 'bg-white border-slate-200/80 hover:border-[#FA5A16]/50 hover:bg-[#FAF7F2]/60'
                      }`}
                    >
                      <img
                        src={country.flag}
                        alt={`${country.name} flag`}
                        className="w-5 h-3.5 rounded-[3px] object-cover shrink-0 shadow-sm border border-slate-200/70"
                        loading="lazy"
                      />
                      <span
                        className={`text-xs font-bold truncate ${
                          isActive ? 'text-[#FA5A16]' : 'text-[#0B192C]'
                        }`}
                      >
                        {country.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: HEADING + 5x2 INDUSTRIES GRID + STATS ================= */}
          <div className="lg:col-span-6 w-full flex flex-col">
            {/* Heading */}
            <h2 className="font-sans font-extrabold text-[#0B192C] tracking-tight leading-[1.15] text-2xl sm:text-3xl md:text-[34px] lg:text-[30px] xl:text-[36px] text-center lg:text-left">
              Trusted by{' '}
              <span className="text-[#FA5A16]">8+ countries</span> worldwide in
              more than{' '}
              <span className="text-[#FA5A16]">10+ industries</span>
            </h2>

            {/* 5 Columns x 2 Rows Industries Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 mt-6 sm:mt-7">
              {INDUSTRIES_GRID.map((industry) => {
                const IconComp = industry.icon;
                return (
                  <div
                    key={industry.id}
                    className="group bg-white rounded-2xl border border-slate-200/85 hover:border-[#FA5A16]/75 p-3 sm:p-3.5 flex flex-col items-center justify-center text-center gap-2.5 shadow-[0_4px_14px_rgba(11,25,44,0.04)] hover:shadow-[0_12px_24px_rgba(250,90,22,0.12)] hover:-translate-y-1 transition-all duration-200 min-h-[108px]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] text-[#FA5A16] group-hover:bg-[#FA5A16] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                      <IconComp className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <span className="text-[11px] sm:text-[11.5px] font-bold text-[#0B192C] leading-snug">
                      {industry.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Key Metrics: 100+ In-House Employees & 11+ Years of Experience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mt-5 sm:mt-6">
              {/* Metric 1: 100+ In-House Employees */}
              <div className="bg-white rounded-2xl border border-slate-200/85 hover:border-[#FA5A16]/50 px-5 py-4 flex items-center gap-4 shadow-[0_6px_20px_rgba(11,25,44,0.05)] transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF4EC] text-[#FA5A16] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <div className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#FA5A16] tracking-tight leading-none">
                    100+
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] mt-1">
                    In-House Employees
                  </div>
                </div>
              </div>

              {/* Metric 2: 11+ Years of Experience */}
              <div className="bg-white rounded-2xl border border-slate-200/85 hover:border-[#FA5A16]/50 px-5 py-4 flex items-center gap-4 shadow-[0_6px_20px_rgba(11,25,44,0.05)] transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF4EC] text-[#FA5A16] flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <div className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#FA5A16] tracking-tight leading-none">
                    11+
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C] mt-1">
                    Years of Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

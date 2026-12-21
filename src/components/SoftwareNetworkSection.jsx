import React, { useState } from 'react';

const softwareList = [
  {
    id: 'netsuite',
    name: 'Oracle NetSuite',
    logo: '/images/software/netsuite.png',
    imgClass: 'w-[84%] max-h-[54px] object-contain',
    angle: -90,
    speed: '2.4s'
  },
  {
    id: 'quickbooks',
    name: 'Intuit QuickBooks',
    logo: '/images/software/quickbooks.svg',
    imgClass: 'w-[88%] max-h-[46px] object-contain',
    angle: -45,
    speed: '2.8s'
  },
  {
    id: 'xero',
    name: 'Xero',
    logo: '/images/software/xero.svg',
    imgClass: 'w-[58%] max-h-[68px] object-contain',
    angle: 0,
    speed: '2.2s'
  },
  {
    id: 'zohobooks',
    name: 'Zoho Books',
    logo: '/images/software/zoho-books.svg',
    imgClass: 'w-[84%] max-h-[48px] object-contain',
    angle: 45,
    speed: '3.0s'
  },
  {
    id: 'sap',
    name: 'SAP',
    logo: '/images/software/sap.svg',
    imgClass: 'w-[68%] max-h-[42px] object-contain',
    angle: 90,
    speed: '2.5s'
  },
  {
    id: 'tally',
    name: 'Tally',
    logo: '/images/software/tally.png',
    imgClass: 'w-[84%] max-h-[54px] object-contain',
    angle: 135,
    speed: '2.7s'
  },
  {
    id: 'dynamics',
    name: 'Microsoft Dynamics 365',
    logo: '/images/software/dynamics365.svg',
    imgClass: 'w-[88%] max-h-[48px] object-contain',
    angle: 180,
    speed: '2.3s'
  },
  {
    id: 'odoo',
    name: 'Odoo',
    logo: '/images/software/odoo.svg',
    imgClass: 'w-[74%] max-h-[36px] object-contain',
    angle: 225,
    speed: '2.9s'
  }
];

export default function SoftwareNetworkSection() {
  const [hoveredSoftware, setHoveredSoftware] = useState(null);

  // Geometry settings for radial network in SVG space (800x800)
  const center = 400;
  const radius = 290;

  return (
    <section className="software-network-section relative w-full bg-white overflow-hidden select-none border-t border-slate-100">
      {/* Subtle Light Ambient Radial Glow Behind Software Network */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-blue-400/[0.08] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 2-Column Split: Left Side Logos Network Diagram | Right Side Heading & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* ================= RIGHT COLUMN (Desktop): Heading & Description ================= */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-center text-center lg:text-left lg:pl-6">
            <h2 className="text-[clamp(1.45rem,6vw,2.75rem)] lg:text-[clamp(2.1rem,3.35vw,3.35rem)] leading-[1.12] font-extrabold text-[#1B2A4A] tracking-[-0.02em]">
              <span className="block whitespace-nowrap">You choose the software,</span>
              <span className="text-[#EAB308] block whitespace-nowrap mt-1">
                We bring the{' '}
                <span className="relative inline-block">
                  EXPERTISE.
                </span>
              </span>
            </h2>
            <p className="alpha-large-body text-slate-600 font-normal mt-4 sm:mt-6 leading-relaxed">
              Because your accounting solution should adapt to you, not the{' '}
              <span className="whitespace-nowrap">other way around.</span>
            </p>

            {/* Feature Highlights */}
            <div className="mt-6 sm:mt-8 space-y-3.5 text-left">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-yellow-50 text-[#EAB308] flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-slate-700 font-bold text-sm sm:text-base">
                  Any Software. No Restrictions.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-yellow-50 text-[#EAB308] flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-slate-700 font-bold text-sm sm:text-base">
                  Seamless Integration With Your Processes.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-yellow-50 text-[#EAB308] flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-slate-700 font-bold text-sm sm:text-base">
                  Expert People Behind the Technology
                </span>
              </div>
            </div>
          </div>

          {/* ================= LEFT COLUMN (Desktop): Circular Software Integration Network Diagram ================= */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex justify-center items-center w-full">
            {/* Desktop & Tablet Circular Network Diagram (800x800 scaling viewBox) */}
            <div className="relative w-full max-w-[480px] lg:max-w-[530px] aspect-square mx-auto hidden sm:block">
              {/* SVG Vector Connections Layer */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 800 800">
                <defs>
                  <filter id="glow-neon-light" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {softwareList.map((item) => {
                  const angleRad = (item.angle * Math.PI) / 180;
                  const targetX = center + radius * Math.cos(angleRad);
                  const targetY = center + radius * Math.sin(angleRad);
                  const isHovered = hoveredSoftware === item.id;

                  return (
                    <g key={item.id}>
                      {/* Dashed Vector Connecting Ray */}
                      <line
                        x1={center}
                        y1={center}
                        x2={targetX}
                        y2={targetY}
                        stroke={isHovered ? '#2563EB' : '#94A3B8'}
                        strokeWidth={isHovered ? '3.5' : '1.8'}
                        strokeDasharray={isHovered ? '8 4' : '5 5'}
                        strokeOpacity={isHovered ? '1' : '0.45'}
                        className="transition-all duration-300"
                      />

                      {/* Primary Moving Blue Data Node */}
                      <circle
                        r={isHovered ? '7' : '5'}
                        fill={isHovered ? '#2563EB' : '#3B82F6'}
                        filter="url(#glow-neon-light)"
                      >
                        <animate
                          attributeName="cx"
                          values={`${targetX};${center}`}
                          dur={isHovered ? '1.2s' : item.speed}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="cy"
                          values={`${targetY};${center}`}
                          dur={isHovered ? '1.2s' : item.speed}
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Secondary Staggered Moving Blue Data Node */}
                      <circle
                        r={isHovered ? '5' : '3.5'}
                        fill="#60A5FA"
                        filter="url(#glow-neon-light)"
                        opacity="0.8"
                      >
                        <animate
                          attributeName="cx"
                          values={`${targetX};${center}`}
                          dur={isHovered ? '1.2s' : item.speed}
                          begin="1.1s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="cy"
                          values={`${targetY};${center}`}
                          dur={isHovered ? '1.2s' : item.speed}
                          begin="1.1s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Central Hub Component: Alphasure */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-full bg-white border-4 border-blue-500/30 shadow-[0_16px_50px_rgba(37,99,235,0.18)] flex flex-col items-center justify-center p-5 transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(37,99,235,0.3)]">
                <div className="w-12 h-12 sm:w-14 sm:h-14 mb-1 flex items-center justify-center">
                  <img
                    src="/images/alphasure-logo-v3.png"
                    alt="Alphasure Logo"
                    className="w-full h-full object-contain filter drop-shadow-md"
                  />
                </div>
                <span className="text-xl sm:text-2xl font-black text-[#1B2A4A] tracking-tight">
                  Alphasure
                </span>
              </div>

              {/* 8 Surrounding Official Software Logo Nodes */}
              {softwareList.map((item) => {
                const angleRad = (item.angle * Math.PI) / 180;
                const leftPct = 50 + (radius / 400) * 50 * Math.cos(angleRad);
                const topPct = 50 + (radius / 400) * 50 * Math.sin(angleRad);
                const isHovered = hoveredSoftware === item.id;

                return (
                  <div
                    key={item.id}
                    title={item.name}
                    onMouseEnter={() => setHoveredSoftware(item.id)}
                    onMouseLeave={() => setHoveredSoftware(null)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`
                    }}
                    className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[112px] h-[112px] sm:w-[126px] sm:h-[126px] rounded-full bg-white border-2 transition-all duration-300 cursor-pointer flex items-center justify-center p-2.5 ${
                      isHovered
                        ? 'border-blue-500 shadow-[0_12px_35px_rgba(37,99,235,0.25)] scale-125 -translate-y-3 z-30 ring-4 ring-blue-500/20'
                        : 'border-slate-200/90 shadow-md hover:shadow-xl hover:border-blue-400'
                    }`}
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      loading="lazy"
                      className={`${item.imgClass} transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Mobile Adaptive Layout */}
            <div className="sm:hidden flex flex-col items-center gap-6 w-full">
              {/* Mobile Central Hub */}
              <div className="w-[160px] h-[160px] rounded-full bg-white border-4 border-blue-400/40 shadow-xl flex flex-col items-center justify-center p-4">
                <div className="w-12 h-12 mb-1 flex items-center justify-center">
                  <img
                    src="/images/alphasure-logo-v3.png"
                    alt="Alphasure Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-xl font-black text-[#1B2A4A]">
                  Alphasure
                </span>
              </div>

              {/* Mobile Software Grid */}
              <div className="grid grid-cols-2 gap-3 w-full">
                {softwareList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-center h-20 shadow-md"
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      loading="lazy"
                      className="max-w-[82%] max-h-[42px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

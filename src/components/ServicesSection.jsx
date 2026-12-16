import React, { useState, useEffect, useRef } from 'react';
import './ServicesSection.css';

const SERVICES_DATA = [
  {
    id: 'incorporation',
    number: '01',
    heading: 'Register your Business',
    image: '/images/services/register-business-bg.jpg',
    subservices: [
      { name: 'Private limited company', id: 'pvt-ltd' },
      { name: 'Limited liability partnership', id: 'llp' },
      { name: 'One person company', id: 'opc' },
      { name: 'Secretarial compliance', id: 'secretarial' }
    ]
  },
  {
    id: 'accounting',
    number: '02',
    heading: 'Accounting',
    image: '/images/services/accounting-bg.jpg',
    subservices: [
      { name: 'Periodic accounting', id: 'periodic-accounting' },
      { name: 'Real time accounting', id: 'real-time-accounting' },
      { name: 'Controller and CFO services', id: 'controller-services' }
    ]
  },
  {
    id: 'tax-compliance',
    number: '03',
    heading: 'Compliance',
    image: '/images/services/compliance-bg.jpg',
    subservices: [
      { name: 'GST registration', id: 'gst-tds-compliance' },
      { name: 'GST filing', id: 'gst-tds-compliance' },
      { name: 'TDS filing', id: 'gst-tds-compliance' },
      { name: 'Income tax filing', id: 'gst-tds-compliance' }
    ]
  },
  {
    id: 'other-services',
    number: '04',
    heading: 'Everything else',
    image: '/images/services/everything-else-bg.jpg',
    subservices: [
      { name: 'Payroll', id: 'everything-else' },
      { name: 'Transfer pricing', id: 'everything-else' },
      { name: 'M & A', id: 'everything-else' },
      { name: 'International taxation', id: 'everything-else' },
      { name: 'IFRS and Ind AS', id: 'everything-else' },
      { name: 'Corporate legal', id: 'everything-else' }
    ]
  }
];

const STICKY_TOP_OFFSET = 116; // Matches fixed announcement bar + navbar height

export default function ServicesSection({ onOpenModal, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [segmentProgress, setSegmentProgress] = useState(0);
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const el = sectionRef.current;
      const stickyEl = stickyRef.current;
      if (!el || !stickyEl || window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const stickyHeight = stickyEl.offsetHeight;
      const scrollableDistance = rect.height - stickyHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = Math.min(
        Math.max(STICKY_TOP_OFFSET - rect.top, 0),
        scrollableDistance
      );
      const totalProgress = scrolled / scrollableDistance;
      const scaled = totalProgress * SERVICES_DATA.length;
      const nextIdx = Math.min(SERVICES_DATA.length - 1, Math.floor(scaled));
      const segProg =
        nextIdx === SERVICES_DATA.length - 1 && totalProgress >= 0.999
          ? 1
          : Math.min(Math.max(scaled - nextIdx, 0), 1);

      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
      setSegmentProgress(segProg);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleHeadingClick = (idx) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    const stickyEl = stickyRef.current;
    if (el && stickyEl && window.innerWidth >= 1024) {
      const rect = el.getBoundingClientRect();
      const sectionTopDoc = window.scrollY + rect.top;
      const scrollableDistance = rect.height - stickyEl.offsetHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (idx + 0.12) / SERVICES_DATA.length;
        const targetScrollY =
          sectionTopDoc - STICKY_TOP_OFFSET + targetProgress * scrollableDistance;
        window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
      }
    }
  };

  const handleNavigateTarget = (pageId) => {
    if (onNavigate && pageId) {
      onNavigate(pageId);
    } else if (onOpenModal) {
      onOpenModal();
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-scroll-section relative w-full bg-white border-t border-slate-100 select-none"
    >
      {/* Sticky Pinned Container on Desktop — pauses cleanly while user scrolls through all 4 services */}
      <div ref={stickyRef} className="services-sticky-viewport">
        <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-0">
          {/* ================= SECTION HEADING ================= */}
          <div className="mb-8 sm:mb-10 lg:mb-10">
            <h2 className="alpha-h2 font-extrabold text-[#0B192C] tracking-tight">
              Our <span className="text-[#FA5A16]">Services</span>
            </h2>
          </div>

          {/* ================= 2-COLUMN SPLIT: LEFT 4 HEADINGS | RIGHT IMAGE + BULLET SUB-POINTS ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* LEFT COLUMN: 4 Numbered Service Headings with Active Vertical Bar */}
            <div className="lg:col-span-5 flex flex-col">
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleHeadingClick(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`services-nav-row group relative w-full text-left py-4 sm:py-5 lg:py-6 pl-5 sm:pl-6 pr-3 border-b border-slate-200/80 first:border-t first:border-slate-200/80 transition-all duration-300 cursor-pointer focus:outline-none ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    {/* Left Vertical Accent Bar (Active Highlight + Scroll Fill) */}
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-full transition-opacity duration-300 ${
                        isActive
                          ? 'bg-slate-200 opacity-100'
                          : 'bg-slate-200 opacity-0 group-hover:opacity-60'
                      }`}
                      aria-hidden="true"
                    >
                      {isActive && (
                        <span
                          className="block w-full bg-[#FA5A16] rounded-full transition-all duration-150"
                          style={{
                            height: `${Math.max(22, Math.round(segmentProgress * 100))}%`
                          }}
                        />
                      )}
                    </span>

                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <span
                        className={`text-xs sm:text-[13px] font-bold tracking-tight mt-1 transition-colors duration-300 ${
                          isActive
                            ? 'text-[#FA5A16]'
                            : 'text-slate-400 group-hover:text-slate-500'
                        }`}
                      >
                        ({service.number})
                      </span>
                      <span
                        className={`text-xl sm:text-2xl lg:text-[26px] xl:text-[30px] font-extrabold tracking-tight leading-[1.18] transition-all duration-300 ${
                          isActive
                            ? 'text-[#0B192C] translate-x-1'
                            : 'text-slate-400/90 group-hover:text-slate-600'
                        }`}
                      >
                        {service.heading}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Pre-mounted Full-Bleed Images + Smooth Crossfading Bullet Lists (Zero Flicker) */}
            <div className="lg:col-span-7 w-full">
              <div className="relative rounded-[24px] overflow-hidden bg-[#0B192C] border border-slate-200/80 shadow-[0_20px_50px_-20px_rgba(11,25,44,0.16)] min-h-[360px] sm:min-h-[400px] lg:min-h-[420px] flex items-center p-7 sm:p-10 lg:p-12">
                {/* All 4 Full-Bleed Background Images Pre-mounted for Zero-Flicker GPU Crossfade */}
                {SERVICES_DATA.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={service.id}
                      src={service.image}
                      alt={service.heading}
                      loading="eager"
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none will-change-[opacity,transform] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                      }`}
                    />
                  );
                })}

                {/* Soft Left-to-Right Dark Gradient Scrim for Crisp White Bullet Legibility */}
                <div
                  className="absolute inset-0 pointer-events-none z-[1]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(11, 25, 44, 0.78) 0%, rgba(11, 25, 44, 0.44) 52%, rgba(11, 25, 44, 0.12) 100%)'
                  }}
                  aria-hidden="true"
                />

                {/* All 4 Bullet Lists Layered in One Grid Cell for Seamless Directional Glide */}
                <div className="relative z-10 grid w-full max-w-lg">
                  {SERVICES_DATA.map((service, idx) => {
                    const isActive = idx === activeIndex;
                    const isAbove = idx < activeIndex;
                    return (
                      <ul
                        key={service.id}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 self-center space-y-4 sm:space-y-5 will-change-[opacity,transform] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
                            : isAbove
                              ? 'opacity-0 -translate-y-4 pointer-events-none z-0'
                              : 'opacity-0 translate-y-4 pointer-events-none z-0'
                        }`}
                      >
                        {service.subservices.map((sub, subIdx) => (
                          <li key={subIdx} className="flex items-start gap-3.5 sm:gap-4">
                            <span
                              className="w-2.5 h-2.5 rounded-full bg-[#FA5A16] mt-2.5 sm:mt-3 shrink-0"
                              aria-hidden="true"
                            />
                            <button
                              type="button"
                              tabIndex={isActive ? 0 : -1}
                              onClick={() => handleNavigateTarget(sub.id)}
                              style={{ minHeight: 'unset' }}
                              className="text-left text-xl sm:text-2xl lg:text-[25px] font-bold text-white hover:text-[#FA5A16] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] tracking-tight leading-snug transition-colors duration-200 cursor-pointer"
                            >
                              {sub.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import {
  Building2,
  Calculator,
  ShieldCheck,
  Layers,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import './ServicesSection.css';

const SERVICES_DATA = [
  {
    id: 'incorporation',
    heading: 'Register your Business',
    icon: Building2,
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
    heading: 'Accounting',
    icon: Calculator,
    image: '/images/services/accounting-bg.jpg',
    subservices: [
      { name: 'Periodic accounting', id: 'periodic-accounting' },
      { name: 'Real time accounting', id: 'real-time-accounting' },
      { name: 'Controller and CFO services', id: 'controller-services' }
    ]
  },
  {
    id: 'tax-compliance',
    heading: 'Compliance',
    icon: ShieldCheck,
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
    heading: 'Everything else',
    icon: Layers,
    image: '/images/services/everything-else-bg.jpg',
    subservices: [
      { name: 'Payroll', id: 'everything-else' },
      { name: 'Transfer pricing', id: 'everything-else' },
      { name: 'M & A', id: 'everything-else' },
      { name: 'International taxation', id: 'everything-else' },
      { name: 'IFRS and Ind AS', id: 'everything-else' },
      { name: 'Corporate legal', id: 'everything-else' },
      { name: 'Digital marketing', id: 'everything-else' }
    ]
  }
];

const STICKY_TOP_OFFSET = 116;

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
      className="services-scroll-section relative w-full bg-white select-none"
    >
      {/* Sticky Pinned Container on Desktop */}
      <div ref={stickyRef} className="services-sticky-viewport">
        <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* ================= LEFT COLUMN: HEADING + SUBTITLE + 4 ICON TABS ================= */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="mb-6 sm:mb-8">
                <h2 className="alpha-h2 font-extrabold text-[#0B192C] tracking-tight">
                  Our <span className="text-[#EAB308]">Services</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-md">
                  A complete suite of business, accounting and compliance services for growing companies.
                </p>
              </div>

              <div className="flex flex-col space-y-1.5">
                {SERVICES_DATA.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  const IconComp = service.icon;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleHeadingClick(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`services-nav-row group relative w-full flex items-center justify-between text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl transition-all duration-300 cursor-pointer focus:outline-none overflow-hidden ${
                        isActive
                          ? 'bg-[#FEF9C3]/85 shadow-sm'
                          : 'bg-transparent hover:bg-slate-50 border-b border-slate-100 last:border-b-0'
                      }`}
                    >
                      {/* Left Active Golden Bar with Scroll Progress */}
                      <span
                        className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl transition-opacity duration-300 ${
                          isActive ? 'bg-[#FDE047] opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      >
                        {isActive && (
                          <span
                            className="block w-full bg-[#EAB308] rounded-full transition-all duration-150"
                            style={{
                              height: `${Math.max(28, Math.round(segmentProgress * 100))}%`
                            }}
                          />
                        )}
                      </span>

                      <span className="flex items-center gap-3.5 pl-1">
                        <IconComp
                          className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                            isActive
                              ? 'text-[#0B192C]'
                              : 'text-slate-400 group-hover:text-[#0B192C]'
                          }`}
                          strokeWidth={1.9}
                        />
                        <span
                          className={`text-base sm:text-lg lg:text-[19px] tracking-tight transition-colors duration-200 ${
                            isActive
                              ? 'font-extrabold text-[#0B192C]'
                              : 'font-semibold text-slate-600 group-hover:text-[#0B192C]'
                          }`}
                        >
                          {service.heading}
                        </span>
                      </span>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'text-[#0B192C] opacity-100 translate-x-0'
                            : 'text-slate-300 opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ================= RIGHT COLUMN: DARK NAVY EDITORIAL CARD + CHECKLIST ================= */}
            <div className="lg:col-span-7 w-full">
              <div className="relative rounded-2xl sm:rounded-[22px] overflow-hidden bg-[#0B192C] shadow-[0_24px_56px_-18px_rgba(11,25,44,0.28)] min-h-[340px] sm:min-h-[380px] lg:min-h-[410px] flex items-center p-7 sm:p-10 lg:p-12">
                {/* Pre-mounted Full-Bleed Background Images for Zero-Flicker Crossfade */}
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

                {/* Deep Navy Left-to-Right Editorial Scrim Matching Mockup */}
                <div
                  className="absolute inset-0 pointer-events-none z-[1]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(11, 25, 44, 0.96) 0%, rgba(11, 25, 44, 0.88) 46%, rgba(11, 25, 44, 0.28) 78%, rgba(11, 25, 44, 0.08) 100%)'
                  }}
                  aria-hidden="true"
                />

                {/* All 4 Checkmark Lists Layered in One Grid Cell */}
                <div className="relative z-10 grid w-full max-w-md">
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
                          <li key={subIdx} className="flex items-center gap-3.5">
                            <CheckCircle2
                              className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#FACC15] shrink-0"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                            <button
                              type="button"
                              tabIndex={isActive ? 0 : -1}
                              onClick={() => handleNavigateTarget(sub.id)}
                              style={{ minHeight: 'unset' }}
                              className="text-left text-lg sm:text-xl lg:text-[21px] font-semibold text-white hover:text-[#FACC15] tracking-tight leading-snug transition-colors duration-200 cursor-pointer"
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

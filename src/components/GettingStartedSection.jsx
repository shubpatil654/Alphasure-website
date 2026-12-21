import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, MessageCircleMore, FileText, Users } from 'lucide-react';
import './GettingStartedSection.css';

const DEFAULT_STEPS = [
  {
    number: 1,
    threshold: 12,
    title: "Let's Talk",
    description: 'We understand your business and recommend the right solution.',
    icon: MessageCircleMore
  },
  {
    number: 2,
    threshold: 50,
    title: 'We Set Everything Up',
    description: 'From documents to software, we handle the onboarding.',
    icon: FileText
  },
  {
    number: 3,
    threshold: 88,
    title: "You're Ready to Go",
    description: 'Meet your dedicated team and focus on growing your business.',
    icon: Users
  }
];

export default function GettingStartedSection({ onOpenModal, steps = DEFAULT_STEPS }) {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = sectionRef.current;
      const stickyEl = stickyRef.current;
      if (!el || !stickyEl) return;

      const rect = el.getBoundingClientRect();

      if (window.innerWidth >= 1024) {
        // Desktop: pinned sticky scroll runway (starts at 0% only when section pins below navbar)
        const headerOffset =
          parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue('--header-height')
          ) || 124;
        const stickyHeight = stickyEl.offsetHeight;
        const scrollableDistance = rect.height - stickyHeight;
        if (scrollableDistance <= 0) return;

        const scrolled = Math.min(
          Math.max(headerOffset - rect.top, 0),
          scrollableDistance
        );
        setScrollProgress(scrolled / scrollableDistance);
      } else {
        // Mobile & Tablet: natural viewport progress when section is in focus
        const vh = window.innerHeight || 800;
        const startY = vh * 0.5;
        const endY = 40;
        const raw = (startY - rect.top) / (startY - endY);
        setScrollProgress(Math.min(1, Math.max(0, raw)));
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const fillPercent = scrollProgress * 100;

  return (
    <section
      id="getting-started"
      ref={sectionRef}
      className="getting-started-scroll-section relative w-full bg-[#F8FAFC] text-[#0B192C] border-t border-slate-100 select-none"
    >
      {/* Sticky Pinned Container on Desktop — pauses cleanly while bar glides 0% -> 100% */}
      <div ref={stickyRef} className="getting-started-sticky-viewport">
        <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
          {/* ================= SECTION HEADER ================= */}
          <div className="text-center mb-12 sm:mb-14">
            <h2 className="alpha-h2 font-extrabold text-[#0B192C] tracking-tight">
              Getting Started is <span className="text-[#EAB308]">Easy</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-[17px] text-slate-600 font-normal max-w-xl mx-auto">
              From understanding your needs to getting you up and running.
            </p>
          </div>

          {/* ================= SCROLL-PINNED 3-STEP HORIZONTAL PROGRESS STEPPER ================= */}
          <div className="relative max-w-5xl mx-auto">
            {/* Desktop Continuous Track + Smooth Scroll-Driven Golden Fill Bar */}
            <div
              className="hidden md:block absolute top-6 left-[6%] right-[6%] h-2 rounded-full bg-slate-200/90 overflow-hidden z-0"
              aria-hidden="true"
            >
              <div
                className="h-full w-full origin-left bg-[#FACC15] rounded-full will-change-transform transition-transform duration-100 ease-out"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
              {steps.map((step, idx) => {
                const IconComp = step.icon || DEFAULT_STEPS[idx]?.icon || MessageCircleMore;
                const threshold = step.threshold ?? DEFAULT_STEPS[idx]?.threshold ?? 50;
                const stepNum = step.number ?? idx + 1;
                const isReached = fillPercent >= threshold;

                return (
                  <div
                    key={stepNum}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Step Number Circle (Lights Up Smoothly as Bar Reaches It) */}
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-extrabold text-lg sm:text-xl transition-all duration-300 ${
                        isReached
                          ? 'bg-[#FACC15] text-[#0B192C] ring-4 ring-[#FEF9C3] shadow-md scale-105'
                          : 'bg-slate-200 text-[#0B192C]/80 ring-4 ring-[#F8FAFC] shadow-sm scale-100'
                      }`}
                    >
                      {stepNum}
                    </div>

                    {/* Step Icon */}
                    <div
                      className={`mt-6 mb-3 transition-all duration-300 ${
                        isReached ? 'text-[#0B192C] -translate-y-0.5' : 'text-slate-500'
                      }`}
                    >
                      <IconComp
                        className="w-9 h-9 sm:w-10 sm:h-10 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Step Title */}
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B192C] tracking-tight mb-2">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-sm sm:text-[15px] text-slate-600 font-normal leading-relaxed max-w-[270px]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= CENTERED BOTTOM CTA BUTTON ================= */}
          <div className="mt-12 sm:mt-14 flex justify-center">
            <button
              onClick={onOpenModal}
              type="button"
              className="alpha-btn group inline-flex items-center justify-center gap-2.5 bg-[#FACC15] hover:bg-[#EAB308] text-[#0B192C] font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 sm:px-10 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] cursor-pointer"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

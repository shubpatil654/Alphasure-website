import React, { useEffect, useRef, useState } from 'react';
import {
  Coins,
  ShieldCheck,
  Laptop,
  Users,
  MessageSquareText,
  Scale
} from 'lucide-react';

const DIFFERENTIATORS = [
  { label: 'No Hidden Cost', icon: Coins },
  { label: 'Clear Accountability', icon: ShieldCheck },
  { label: 'Technology with Human Oversight', icon: Laptop },
  { label: 'Dedicated Experts', icon: Users },
  { label: 'Proactive Communication', icon: MessageSquareText },
  { label: 'Ethical Advice', icon: Scale }
];

export default function WhatSetsUsApartSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="what-sets-us-apart-section relative w-full bg-white border-t border-slate-100 overflow-hidden select-none"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Editorial Split: Left Heading | Center Slanted Apple Visual | Right 6 Icon Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center w-full">
          {/* ================= LEFT COLUMN: VERTICAL GOLD BAR + HEADING + SUBTITLE ================= */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <div className="border-l-4 border-[#FACC15] pl-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-extrabold text-[#0B192C] tracking-tight leading-[1.12]">
                <span className="block">What Sets</span>
                <span className="block">
                  Us <span className="text-[#EAB308]">Apart</span>
                </span>
              </h2>
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xs pl-6">
              The right mix of technology, expertise and a truly client-first approach.
            </p>
          </div>

          {/* ================= CENTER COLUMN: SLANTED RED APPLE PHOTO WITH GOLDEN CORNER ACCENT ================= */}
          <div
            className={`lg:col-span-4 flex justify-center px-3 sm:px-4 transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] lg:max-w-none group">
              {/* Golden Yellow Bottom-Right Slanted Accent Backdrop */}
              <div
                className="absolute -bottom-3 -right-3 top-6 left-6 rounded-2xl bg-[#FACC15] transform -skew-x-6 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                aria-hidden="true"
              />

              {/* Slanted Photo Frame (Inner image counter-skewed so apple geometry stays true) */}
              <div className="relative rounded-2xl overflow-hidden shadow-[0_22px_50px_-15px_rgba(11,25,44,0.28)] transform -skew-x-6 bg-[#0B192C]">
                <img
                  src="/images/red-apple-standout.jpg"
                  alt="Standout Red Apple among black and white apples"
                  className="w-full h-[320px] sm:h-[360px] lg:h-[390px] object-cover object-center transform skew-x-6 scale-[1.16] transition-transform duration-700 group-hover:scale-[1.22] block"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: 6 ICON-BADGE DIFFERENTIATORS ================= */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-slate-100">
            {DIFFERENTIATORS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.label}
                  style={{ transitionDelay: isVisible ? `${(idx + 1) * 70}ms` : '0ms' }}
                  className={`group flex items-center gap-4 py-3.5 sm:py-4 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FEF9C3] border border-[#FDE047]/80 text-[#0B192C] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#FACC15] group-hover:scale-105 shadow-sm">
                    <IconComp className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
                  </div>
                  <span className="font-sans font-bold text-base sm:text-lg text-[#0B192C] group-hover:text-[#CA8A04] tracking-tight leading-snug transition-colors duration-200">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';

export default function TrustBar() {
  return (
    <div className="w-full flex justify-center px-2 sm:px-4">
      {/* Compact Floating Frosted Glass Bar (Google Reviews + ISO 27001) */}
      <div className="glass-panel inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-4 sm:gap-7 md:gap-9 rounded-2xl sm:rounded-[22px] px-5 sm:px-7 py-3 sm:py-3.5 shadow-2xl">
        
        {/* Item 1: Google 5 Star Rating */}
        <div className="flex items-center justify-center select-none">
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Google G Logo SVG */}
            <svg className="w-5 h-5 sm:w-7 sm:h-7 shrink-0 filter drop-shadow-md" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>

            <div className="flex flex-col items-start text-left min-w-0">
              {/* 5 Yellow Stars */}
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-400 stroke-amber-400" />
                ))}
                <span className="text-white font-extrabold text-xs sm:text-sm ml-1 leading-none">5.0</span>
              </div>
              <span className="text-white/90 font-bold text-[10.5px] sm:text-xs mt-0.5 tracking-tight whitespace-nowrap">
                100+ Google Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="hidden sm:block w-px h-8 bg-white/25" aria-hidden="true" />

        {/* Item 2: ISO 27001 Certification Badge */}
        <div className="flex items-center justify-center select-none">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-md">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex flex-col items-start text-left min-w-0">
              <span className="text-white font-black text-xs sm:text-sm tracking-wide leading-tight whitespace-nowrap">
                ISO 27001
              </span>
              <span className="text-emerald-400 font-extrabold text-[10px] sm:text-[11px] tracking-tight mt-0.5 whitespace-nowrap">
                Certified Secure
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

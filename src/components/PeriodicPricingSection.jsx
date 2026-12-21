import React, { useState } from 'react';
import { FileText, BarChart3, Check, ArrowRight } from 'lucide-react';

export default function PeriodicPricingSection({ onOpenModal }) {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF9F6] via-[#FFFDF2] to-[#FAF9F6] py-16 sm:py-20 lg:py-24 select-none"
      id="periodic-pricing"
    >
      {/* Background Soft Golden Yellow Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#FACC15]/12 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#FDE047]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#EAB308]/[0.08] rounded-full blur-[130px]" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        {/* ================= Header Area ================= */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <h2 className="alpha-h2 font-black text-[#0B192C] tracking-tight whitespace-normal sm:whitespace-nowrap">
            Small Business,{' '}
            <span className="text-[#EAB308]">Smart Pricing</span>
          </h2>
          <p className="text-slate-600 font-semibold text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mt-3 sm:mt-4">
            Everything Your Business Needs. Nothing You Don’t
          </p>

          {/* ================= Monthly / Yearly Pill Toggle ================= */}
          <div className="mt-5 sm:mt-6 inline-flex items-center p-1.5 rounded-full bg-slate-200/80 backdrop-blur-md border border-slate-300/60 shadow-inner">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 sm:px-8 py-2.5 rounded-full font-extrabold text-sm sm:text-base transition-all duration-300 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#FACC15] text-[#0B192C] shadow-md shadow-yellow-500/30 scale-100'
                  : 'text-slate-700 hover:text-[#0B192C]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 sm:px-8 py-2.5 rounded-full font-extrabold text-sm sm:text-base transition-all duration-300 cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-[#FACC15] text-[#0B192C] shadow-md shadow-yellow-500/30 scale-100'
                  : 'text-slate-700 hover:text-[#0B192C]'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* ================= 2 Pricing Cards ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full max-w-4xl mx-auto items-stretch">
          {/* ================= CARD 1: Monthly Plan ================= */}
          <div
            className={`group relative rounded-[32px] p-7 sm:p-9 md:p-10 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] text-[#0B192C] shadow-[0_25px_60px_-15px_rgba(234,179,8,0.38)] border-2 border-[#FEF08A] scale-[1.02] z-20'
                : 'bg-white/95 backdrop-blur-xl text-[#0B192C] border-2 border-yellow-200/80 shadow-[0_15px_40px_rgba(11,25,44,0.06)] hover:border-[#FACC15] hover:shadow-[0_20px_45px_rgba(234,179,8,0.14)] z-10'
            }`}
            onClick={() => setBillingCycle('monthly')}
          >
            {/* Top Glowing Glass Rings Accent */}
            <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
                <circle
                  cx="160"
                  cy="40"
                  r="70"
                  stroke={billingCycle === 'monthly' ? '#FFFFFF' : '#EAB308'}
                  strokeWidth="1.5"
                  strokeOpacity={billingCycle === 'monthly' ? '0.45' : '0.2'}
                />
                <circle
                  cx="160"
                  cy="40"
                  r="40"
                  stroke={billingCycle === 'monthly' ? '#FFFFFF' : '#EAB308'}
                  strokeWidth="1.5"
                  strokeOpacity={billingCycle === 'monthly' ? '0.55' : '0.26'}
                />
              </svg>
            </div>

            {/* Top Left Circular Orbit Dot */}
            <div
              className={`absolute top-6 left-8 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
                billingCycle === 'monthly'
                  ? 'border-[#0B192C]/35 bg-white/75 shadow-sm'
                  : 'border-[#EAB308]/50 bg-[#FEF9C3]'
              }`}
            />

            <div>
              {/* Plan Icon */}
              <div className="flex justify-center mb-4">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                    billingCycle === 'monthly'
                      ? 'bg-[#0B192C]/10 text-[#0B192C] backdrop-blur-md border border-[#0B192C]/15'
                      : 'bg-[#FEFCE8] text-[#CA8A04] border border-[#FEF08A]'
                  }`}
                >
                  <FileText className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
                </div>
              </div>

              {/* Packages Starting from Header Badge */}
              <div className="text-center mb-1">
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    billingCycle === 'monthly' ? 'text-[#0B192C]/75' : 'text-[#CA8A04]'
                  }`}
                >
                  Packages Starting from
                </span>
              </div>

              {/* Plan Title & Subtitle */}
              <div className="text-center mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 text-[#0B192C]">
                  Monthly Plan
                </h3>
                <p
                  className={`text-sm sm:text-base font-medium ${
                    billingCycle === 'monthly' ? 'text-[#0B192C]/80' : 'text-slate-500'
                  }`}
                >
                  Upto 50 transactions
                </p>
              </div>

              {/* Price Display */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#0B192C]">
                    ₹ 3,000
                  </span>
                </div>
                {/* Horizontal Divider Line */}
                <div
                  className={`w-16 h-[2px] mx-auto mt-4 rounded-full ${
                    billingCycle === 'monthly' ? 'bg-[#0B192C]/25' : 'bg-[#EAB308]/40'
                  }`}
                />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3.5 sm:space-y-4 mb-8 pt-2">
                {[
                  'Monthly book-keeping',
                  'Monthly closing and reporting package',
                  'Monthly review call with your accountant',
                  'Books ready for GST and TDS filing'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        billingCycle === 'monthly'
                          ? 'bg-[#0B192C]/15 text-[#0B192C]'
                          : 'bg-[#FEF9C3] text-[#CA8A04]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span
                      className={`text-sm sm:text-[15px] font-semibold ${
                        billingCycle === 'monthly' ? 'text-[#0B192C]' : 'text-slate-700'
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal();
              }}
              className={`w-full py-3.5 sm:py-4 rounded-2xl font-extrabold text-base tracking-wide flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-md cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#0B192C] hover:bg-[#13294B] text-white shadow-slate-900/20'
                  : 'bg-[#FACC15] hover:bg-[#EAB308] text-[#0B192C] shadow-yellow-500/25'
              }`}
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* ================= CARD 2: Yearly Plan ================= */}
          <div
            className={`group relative rounded-[32px] p-7 sm:p-9 md:p-10 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer ${
              billingCycle === 'yearly'
                ? 'bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] text-[#0B192C] shadow-[0_25px_60px_-15px_rgba(234,179,8,0.38)] border-2 border-[#FEF08A] scale-[1.02] z-20'
                : 'bg-white/95 backdrop-blur-xl text-[#0B192C] border-2 border-yellow-200/80 shadow-[0_15px_40px_rgba(11,25,44,0.06)] hover:border-[#FACC15] hover:shadow-[0_20px_45px_rgba(234,179,8,0.14)] z-10'
            }`}
            onClick={() => setBillingCycle('yearly')}
          >
            {/* Top Glowing Glass Rings Accent */}
            <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
                <circle
                  cx="160"
                  cy="40"
                  r="70"
                  stroke={billingCycle === 'yearly' ? '#FFFFFF' : '#EAB308'}
                  strokeWidth="1.5"
                  strokeOpacity={billingCycle === 'yearly' ? '0.45' : '0.2'}
                />
                <circle
                  cx="160"
                  cy="40"
                  r="40"
                  stroke={billingCycle === 'yearly' ? '#FFFFFF' : '#EAB308'}
                  strokeWidth="1.5"
                  strokeOpacity={billingCycle === 'yearly' ? '0.55' : '0.26'}
                />
              </svg>
            </div>

            {/* Top Left Circular Orbit Dot */}
            <div
              className={`absolute top-6 left-8 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
                billingCycle === 'yearly'
                  ? 'border-[#0B192C]/35 bg-white/75 shadow-sm'
                  : 'border-[#EAB308]/50 bg-[#FEF9C3]'
              }`}
            />

            <div>
              {/* Plan Icon */}
              <div className="flex justify-center mb-4">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                    billingCycle === 'yearly'
                      ? 'bg-[#0B192C]/10 text-[#0B192C] backdrop-blur-md border border-[#0B192C]/15'
                      : 'bg-[#FEFCE8] text-[#CA8A04] border border-[#FEF08A]'
                  }`}
                >
                  <BarChart3 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
                </div>
              </div>

              {/* Packages Starting from Header Badge */}
              <div className="text-center mb-1">
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    billingCycle === 'yearly' ? 'text-[#0B192C]/75' : 'text-[#CA8A04]'
                  }`}
                >
                  Packages Starting from
                </span>
              </div>

              {/* Plan Title & Subtitle */}
              <div className="text-center mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 text-[#0B192C]">
                  Yearly Plan
                </h3>
                <p
                  className={`text-sm sm:text-base font-medium ${
                    billingCycle === 'yearly' ? 'text-[#0B192C]/80' : 'text-slate-500'
                  }`}
                >
                  Upto 500 transactions
                </p>
              </div>

              {/* Price Display */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#0B192C]">
                    ₹ 15,000
                  </span>
                </div>
                {/* Horizontal Divider Line */}
                <div
                  className={`w-16 h-[2px] mx-auto mt-4 rounded-full ${
                    billingCycle === 'yearly' ? 'bg-[#0B192C]/25' : 'bg-[#EAB308]/40'
                  }`}
                />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3.5 sm:space-y-4 mb-8 pt-2">
                {[
                  'Annual book-keeping',
                  'Annual closing and reporting package',
                  'Annual review call with your accountant',
                  'Books ready for Income Tax filing'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        billingCycle === 'yearly'
                          ? 'bg-[#0B192C]/15 text-[#0B192C]'
                          : 'bg-[#FEF9C3] text-[#CA8A04]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span
                      className={`text-sm sm:text-[15px] font-semibold ${
                        billingCycle === 'yearly' ? 'text-[#0B192C]' : 'text-slate-700'
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal();
              }}
              className={`w-full py-3.5 sm:py-4 rounded-2xl font-extrabold text-base tracking-wide flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-md cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-[#0B192C] hover:bg-[#13294B] text-white shadow-slate-900/20'
                  : 'bg-[#FACC15] hover:bg-[#EAB308] text-[#0B192C] shadow-yellow-500/25'
              }`}
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= Footnote Note ================= */}
        <div className="mt-8 text-center max-w-2xl mx-auto px-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-relaxed">
            *Number of transactions: Bank transactions + Supplier invoices + Customer invoices
          </p>
        </div>
      </div>
    </section>
  );
}

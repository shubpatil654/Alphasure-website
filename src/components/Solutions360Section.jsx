import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  FileText,
  Briefcase,
  Globe,
  Scale,
  Calculator,
  ShieldCheck,
  Lock,
  Megaphone
} from 'lucide-react';
import './Solutions360Section.css';

export const SOLUTIONS_360_ITEMS = [
  {
    id: 'gst-customs',
    title: 'GST & Customs',
    partnerName: "Optitax's",
    partnerLogo: '/images/partners/optitax-logo.png',
    logoClass: 'fan360-logo-optitax',
    icon: FileText,
    isGrouped: true,
    groups: [
      {
        label: 'A) GST –',
        pointers: [
          'GST Refund',
          'Health check',
          'HSN Classification, Advisory and Litigation Support',
          'GST Assessments, Audits & Investigations'
        ]
      },
      {
        label: 'B) Customs –',
        pointers: [
          'Trade compliance advisory support',
          'Classification of goods',
          'Regulatory updates & implementation',
          'Customs departmental audit',
          'Health check of import/export transactions',
          'Related Party import compliance',
          'RoDTEP scrip purchase assistance',
          'Duty Drawback – Brand rate',
          'Vendor drawback',
          'Import License',
          'BOE/SB amendment',
          'Custom duty refund',
          'Import of goods at concessional rate'
        ]
      }
    ],
    pointers: []
  },
  {
    id: 'ifrs',
    title: 'IFRS',
    partnerName: 'Fin Pro Consulting',
    partnerLogo: '/images/partners/finpro-consulting-logo.png',
    logoClass: 'fan360-logo-finpro',
    icon: Globe,
    isGrouped: false,
    pointers: [
      'Ind AS / IFRS / US GAAP conversion',
      'IPO reporting (Main Board and SME)',
      'ESOP Accounting'
    ]
  },
  {
    id: 'm-and-a',
    title: 'M&A',
    partnerName: 'Transedge advisory',
    partnerLogo: '/images/partners/transedge-logo.png',
    logoClass: 'fan360-logo-transedge',
    icon: Briefcase,
    isGrouped: false,
    pointers: [
      'Corporate Structuring',
      'Regulatory Advisory',
      'Equity and Debt Fundraising',
      'International Taxation'
    ]
  },
  {
    id: 'corporate-legal',
    title: 'Corporate Legal',
    partnerName: 'Stride Legal',
    partnerLogo: '/images/partners/stride-legal-logo.png',
    logoClass: 'fan360-logo-stride',
    icon: Scale,
    isGrouped: false,
    pointers: [
      'Founders Agreements',
      'Start up Advisory',
      'Labor & Employment Law',
      'Commercial Agreements'
    ]
  },
  {
    id: 'transfer-pricing',
    title: 'Transfer Pricing',
    partnerName: 'Arcubus',
    partnerLogo: '/images/partners/arcubus-logo.png',
    logoClass: 'fan360-logo-arcubus',
    icon: ShieldCheck,
    isGrouped: false,
    pointers: [
      'TP Benchmarking Study',
      'TP Assessment support',
      'Planning study for price / margin setting',
      'Agreement review / drafting support'
    ]
  },
  {
    id: 'payroll',
    title: 'Payroll',
    partnerName: 'Paysquare',
    partnerLogo: '/images/partners/paysquare-logo.png',
    logoClass: 'fan360-logo-paysquare',
    icon: Calculator,
    isGrouped: false,
    pointers: [
      'Payroll Outsourcing',
      'Statutory Compliance',
      'Leave Management',
      'Employer of Record'
    ]
  },
  {
    id: 'data-cyber-security',
    title: 'Data and Cyber Security',
    partnerName: 'Tvishi',
    partnerLogo: '/images/partners/tvishi-logo.png',
    logoClass: 'fan360-logo-tvishi',
    icon: Lock,
    isGrouped: false,
    intro:
      'Tvishi Technologies is an IT Infrastructure and Cybersecurity Solutions provider with over 11 years of experience in delivering reliable, secure, and scalable technology solutions to organizations. We help businesses strengthen their IT infrastructure, protect critical business information, improve operational efficiency, and address their security & compliance requirements through tailored technology solutions.',
    pointers: [
      'IT Infrastructure & Data Center Solutions',
      'Networking & Enterprise Wi-Fi Solutions',
      'Cybersecurity & Endpoint Protection',
      'Data Security & Compliance',
      'Cloud & Data Management',
      'Backup & Disaster Recovery',
      'Software Licensing & Subscription Management',
      'Managed IT Services & Technical Support'
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital marketing',
    partnerName: 'Boldsight',
    partnerLogo: '/images/partners/boldsight-logo.png',
    logoClass: 'fan360-logo-boldsight',
    icon: Megaphone,
    isGrouped: false,
    intro:
      'Boldsight is an outcome-focussed digital marketing and business growth firm, built for founders who understand that brand is leverage. Our work often sits at the intersection of strategy, design, marketing, AI & automations and data-driven growth.',
    pointers: [
      'Growth Strategy & Structured Planning',
      'Identity Design & Branding',
      'Website Design & Development + SEO',
      'Social Media Content & Management',
      'Performance Marketing (Meta Ads & Google Ads)',
      'E-Commerce Setup (Amazon/Shopify/BlinkIt)',
      'AI Automations & CRM Setup',
      'Whatsapp & Email Marketing'
    ]
  }
];

// Symmetric arched fan geometry for 8 postcards:
// Visible slots: -3, -2, -1 (left wing), 0 (center hero card), +1, +2, +3 (right wing)
// Slot 4 sits tucked invisibly behind the deck so wrap-around transitions never sweep across the front.
const FAN_SLOTS = {
  '-3': { tx: -1.52, ty: 0.56, rot: -28, sc: 0.87, op: 0.78, z: 4 },
  '-2': { tx: -1.08, ty: 0.28, rot: -19, sc: 0.92, op: 0.9, z: 7 },
  '-1': { tx: -0.58, ty: 0.08, rot: -10, sc: 0.96, op: 0.96, z: 10 },
  '0': { tx: 0, ty: 0, rot: 0, sc: 1, op: 1, z: 20 },
  '1': { tx: 0.58, ty: 0.08, rot: 10, sc: 0.96, op: 0.96, z: 10 },
  '2': { tx: 1.08, ty: 0.28, rot: 19, sc: 0.92, op: 0.9, z: 7 },
  '3': { tx: 1.52, ty: 0.56, rot: 28, sc: 0.87, op: 0.78, z: 4 },
  '4': { tx: 0, ty: 0.42, rot: 0, sc: 0.78, op: 0, z: 1 }
};

export default function Solutions360Section({ onOpenModal }) {
  const total = SOLUTIONS_360_ITEMS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [flippedId, setFlippedId] = useState(null);
  const prevActiveRef = useRef(activeIndex);

  useEffect(() => {
    prevActiveRef.current = activeIndex;
  }, [activeIndex]);

  // Gentle auto-rotation; pauses whenever the user hovers over the tabs or carousel
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setFlippedId(null);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const offsetFor = (idx, active) => {
    let off = (idx - active + total) % total;
    if (off > total / 2) off -= total;
    return off; // -3, -2, -1, 0, 1, 2, 3, 4
  };

  const handleSelectIndex = (idx) => {
    setFlippedId(null);
    setActiveIndex(idx);
  };

  return (
    <section
      id="360-solutions"
      className="fan360-section relative w-full overflow-hidden bg-[#FAF7F2] border-t border-slate-200/70 pt-14 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:pb-24 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setFlippedId(null);
      }}
    >
      <div className="max-w-[1380px] mx-auto relative px-4 sm:px-6 lg:px-8">
        {/* ================= SECTION HEADING ================= */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="alpha-h2 font-black text-[#0B192C] tracking-tight">
            We Offer{' '}
            <span className="relative inline-block text-[#EAB308]">
              360° Solutions
            </span>
          </h2>
        </div>

        {/* ================= TOP 8 SERVICE LABEL BOXES ================= */}
        <div
          className="fan360-service-bar"
          role="tablist"
          aria-label="360 Degree Solution Services"
        >
          {SOLUTIONS_360_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectIndex(idx)}
                className={`fan360-service-box ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* ================= FANNED POSTCARD CAROUSEL ================= */}
        <div className="fan360-stage-wrapper relative">
          <div className="fan360-stage">
            {SOLUTIONS_360_ITEMS.map((item, idx) => {
              const offset = offsetFor(idx, activeIndex);
              const prevOffset = offsetFor(idx, prevActiveRef.current);
              const isHiddenWrap =
                offset === 4 || prevOffset === 4 || Math.abs(prevOffset - offset) > 3;
              const abs = Math.min(Math.abs(offset), 3);
              const slot = FAN_SLOTS[offset] || FAN_SLOTS['4'];
              const isCenter = offset === 0;
              const isFlipped = isCenter && flippedId === item.id;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className={`fan360-card-wrap fan360-tone-${abs} ${isCenter ? 'is-center' : ''} ${
                    isFlipped ? 'is-flipped' : ''
                  } ${offset === 4 ? 'is-rear' : ''} ${isHiddenWrap ? 'is-wrap' : ''}`}
                  style={{
                    '--tx': slot.tx,
                    '--ty': slot.ty,
                    '--rot': `${slot.rot}deg`,
                    '--sc': slot.sc,
                    '--op': slot.op,
                    zIndex: isFlipped ? 60 : slot.z
                  }}
                  onMouseEnter={() => {
                    if (isCenter) setFlippedId(item.id);
                  }}
                  onMouseLeave={() => {
                    if (isCenter) setFlippedId(null);
                  }}
                  onClick={() => {
                    if (!isCenter) {
                      handleSelectIndex(idx);
                      return;
                    }
                    setFlippedId((prev) => (prev === item.id ? null : item.id));
                  }}
                  role="button"
                  tabIndex={offset === 4 ? -1 : 0}
                  aria-label={`${item.title} by ${item.partnerName}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (!isCenter) {
                        handleSelectIndex(idx);
                      } else {
                        setFlippedId((prev) => (prev === item.id ? null : item.id));
                      }
                    }
                  }}
                >
                  <div className="fan360-card">
                    {/* ================ FRONT FACE (LOGO + SERVICE TITLE) ================ */}
                    <div className="fan360-face fan360-front">
                      <div className="fan360-front-accent" aria-hidden="true" />

                      {/* Top Service Title */}
                      <div className="fan360-front-header">
                        <span className="fan360-title">{item.title}</span>
                      </div>

                      {/* Center White Partner Logo Stage */}
                      <div className="fan360-logo-stage">
                        <img
                          src={item.partnerLogo}
                          alt={`${item.partnerName} logo`}
                          className={`fan360-logo-img ${item.logoClass || ''}`}
                          loading="lazy"
                        />
                      </div>

                      {/* Bottom Partner Caption */}
                      <div className="fan360-front-footer">
                        <span className="fan360-partner-label">{item.partnerName}</span>
                      </div>
                    </div>

                    {/* ================ BACK FACE (DETAILS ON HOVER FLIP) ================ */}
                    <div className="fan360-face fan360-back">
                      {item.isBlank ? (
                        /* Boldsight / Digital marketing intentionally kept blank */
                        <div className="w-full h-full" aria-label="Digital marketing details" />
                      ) : (
                        <>
                          <div className="fan360-back-header">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="fan360-back-icon">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <h4 className="fan360-back-title truncate">{item.title}</h4>
                                <p className="fan360-back-partner truncate">{item.partnerName}</p>
                              </div>
                            </div>
                          </div>

                          <div className="fan360-back-list custom-scrollbar">
                            {item.intro && (
                              <p className="fan360-back-intro">{item.intro}</p>
                            )}

                            {item.isGrouped ? (
                              item.groups.map((grp, gIdx) => (
                                <div key={gIdx} className="mb-3 last:mb-0">
                                  <div className="fan360-group-label">{grp.label}</div>
                                  {grp.pointers.map((pt, pIdx) => (
                                    <div key={pIdx} className="fan360-point">
                                      <span className="fan360-dot" />
                                      <span>{pt}</span>
                                    </div>
                                  ))}
                                </div>
                              ))
                            ) : (
                              item.pointers.map((pt, pIdx) => (
                                <div key={pIdx} className="fan360-point">
                                  <span className="fan360-dot" />
                                  <span>{pt}</span>
                                </div>
                              ))
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (typeof onOpenModal === 'function') onOpenModal('call');
                            }}
                            className="fan360-cta"
                          >
                            <span>Talk to a Specialist</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM COPY BELOW FAN ================= */}
        <div className="relative z-20 text-center mt-4 sm:mt-6">
          <h3 className="mx-auto max-w-[700px] font-bold text-[#0B192C] tracking-tight leading-snug text-xl sm:text-2xl lg:text-[30px]">
            Your business shouldn’t need a separate service provider for every new requirement.
          </h3>
          <p className="mx-auto mt-3 sm:mt-4 max-w-[760px] text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
            Whether you are expanding internationally, preparing for an acquisition, facing a tax assessment or simply looking for a better way to manage your finances, Alphasure can help you find the right expertise.
          </p>
        </div>
      </div>
    </section>
  );
}

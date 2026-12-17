import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, PhoneCall, Building2, UserCheck, Users, ShieldCheck, 
  ArrowRight, Sparkles, CalendarClock, Activity, Sliders, FileSpreadsheet,
  Calculator, Briefcase, BookOpen, MessageSquareQuote, HelpCircle
} from 'lucide-react';
import AlphasureLogo from './AlphasureLogo';

export default function Navbar({ onOpenModal, activePage = 'home', onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileRegisterOpen, setMobileRegisterOpen] = useState(false);
  const [mobileAccountingOpen, setMobileAccountingOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isAccountingOpen, setIsAccountingOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  const headerRef = useRef(null);
  const headerHeightSetRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure the un-scrolled fixed header height so every page hero video starts cleanly below it (zero top crop)
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeaderHeight = () => {
      if (window.scrollY <= 15 || !headerHeightSetRef.current) {
        const rect = el.getBoundingClientRect();
        if (rect.height > 0) {
          document.documentElement.style.setProperty('--header-height', `${Math.round(rect.height)}px`);
          headerHeightSetRef.current = true;
        }
      }
    };

    updateHeaderHeight();
    const ro = new ResizeObserver(updateHeaderHeight);
    ro.observe(el);
    window.addEventListener('resize', updateHeaderHeight, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);
  
  const registerTimeoutRef = useRef(null);
  const accountingTimeoutRef = useRef(null);
  const aboutTimeoutRef = useRef(null);
  const resourcesTimeoutRef = useRef(null);

  const handleRegisterEnter = () => {
    if (registerTimeoutRef.current) clearTimeout(registerTimeoutRef.current);
    if (accountingTimeoutRef.current) clearTimeout(accountingTimeoutRef.current);
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    setIsAccountingOpen(false);
    setIsAboutOpen(false);
    setIsResourcesOpen(false);
    setIsRegisterOpen(true);
  };

  const handleRegisterLeave = () => {
    registerTimeoutRef.current = setTimeout(() => {
      setIsRegisterOpen(false);
    }, 150);
  };

  const handleAccountingEnter = () => {
    if (accountingTimeoutRef.current) clearTimeout(accountingTimeoutRef.current);
    if (registerTimeoutRef.current) clearTimeout(registerTimeoutRef.current);
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    setIsRegisterOpen(false);
    setIsAboutOpen(false);
    setIsResourcesOpen(false);
    setIsAccountingOpen(true);
  };

  const handleAccountingLeave = () => {
    accountingTimeoutRef.current = setTimeout(() => {
      setIsAccountingOpen(false);
    }, 150);
  };

  const handleAboutEnter = () => {
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    if (registerTimeoutRef.current) clearTimeout(registerTimeoutRef.current);
    if (accountingTimeoutRef.current) clearTimeout(accountingTimeoutRef.current);
    if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    setIsRegisterOpen(false);
    setIsAccountingOpen(false);
    setIsResourcesOpen(false);
    setIsAboutOpen(true);
  };

  const handleAboutLeave = () => {
    aboutTimeoutRef.current = setTimeout(() => {
      setIsAboutOpen(false);
    }, 150);
  };

  const handleResourcesEnter = () => {
    if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    if (registerTimeoutRef.current) clearTimeout(registerTimeoutRef.current);
    if (accountingTimeoutRef.current) clearTimeout(accountingTimeoutRef.current);
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    setIsRegisterOpen(false);
    setIsAccountingOpen(false);
    setIsAboutOpen(false);
    setIsResourcesOpen(true);
  };

  const handleResourcesLeave = () => {
    resourcesTimeoutRef.current = setTimeout(() => {
      setIsResourcesOpen(false);
    }, 150);
  };

  // Register Your Business Submenu
  const registerSubmenu = [
    { 
      name: 'Private Limited Company', 
      id: 'pvt-ltd',
      subheading: 'The gold standard',
      icon: Building2,
    },
    { 
      name: 'One Person Company', 
      id: 'opc',
      subheading: 'Single founder ownership',
      icon: UserCheck,
    },
    { 
      name: 'Limited Liability Partnership', 
      id: 'llp',
      subheading: 'Flexible partnership',
      icon: Users,
    },
    { 
      name: 'Secretarial Compliance', 
      id: 'secretarial',
      subheading: 'Annual ROC filings',
      icon: ShieldCheck,
    },
  ];

  // Accounting and Compliance Submenu
  const accountingSubmenu = [
    { 
      name: 'Periodic accounting', 
      id: 'periodic-accounting',
      subheading: 'Monthly & yearly balance',
      icon: CalendarClock,
    },
    { 
      name: 'Real time accounting', 
      id: 'real-time-accounting',
      subheading: 'Continuous financial tracking',
      icon: Activity,
    },
    { 
      name: 'Controller services', 
      id: 'controller-services',
      subheading: 'Strategic oversight & CFO',
      icon: Sliders,
    },
    { 
      name: 'TAX compliance', 
      id: 'gst-tds-compliance',
      subheading: 'Accurate tax return filings',
      icon: FileSpreadsheet,
    },
  ];

  // About Submenu
  const aboutSubmenu = [
    { 
      name: 'About us', 
      id: 'about',
      subheading: 'Our story, values & leadership',
      icon: Building2,
    },
    { 
      name: 'Careers', 
      id: 'careers',
      subheading: 'Join our growing team',
      icon: Briefcase,
    },
  ];

  // Resources Submenu (Blogs, Testimonials, FAQ's)
  const resourcesSubmenu = [
    { 
      name: 'Blogs', 
      id: 'blogs',
      subheading: 'Articles, guides & expert insights',
      icon: BookOpen,
    },
    { 
      name: 'Testimonials', 
      id: 'testimonials',
      subheading: 'Client reviews & success stories',
      icon: MessageSquareQuote,
    },
    { 
      name: "FAQ's", 
      id: 'faqs',
      subheading: 'Answers to common questions',
      icon: HelpCircle,
    },
  ];

  const otherNavLinksBefore = [
    { name: 'EVERYTHING ELSE', page: 'everything-else', href: '#everything-else' },
    { name: 'PRICING', page: 'pricing', href: '#pricing' },
  ];

  const handleNavClick = (e, page) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* ================= TOP ANNOUNCEMENT BAR (RAZORPAY-STYLE) ================= */}
      <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#FEFCE8] via-[#FFFDF2] to-[#FEF08A] border-b border-[#EAB308]/20 text-[#0B192C]">
        {/* Subtle ambient decorative glow matching reference ribbon depth */}
        <div
          className="pointer-events-none absolute -left-10 -top-10 h-28 w-56 rounded-full bg-[#EAB308]/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-1/4 -bottom-10 h-24 w-64 rounded-full bg-[#EAB308]/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5 md:py-4 flex items-center justify-center">
          {/* Center Main Announcement Copy + Know More CTA */}
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-2 text-center">
            <p className="text-sm sm:text-base md:text-[17px] lg:text-[18px] font-semibold text-[#0B192C] leading-snug tracking-tight">
              <span>
                Incorporation @ just{' '}
                <strong className="font-extrabold text-[#EAB308]">₹10,000</strong>
              </span>
              <span className="mx-2.5 sm:mx-3 text-[#0B192C]/35 font-normal">|</span>
              <span>
                Accounting starts @ just{' '}
                <strong className="font-extrabold text-[#EAB308]">₹3,000</strong>
              </span>
            </p>

            <button
              type="button"
              onClick={(e) => handleNavClick(e, 'pricing')}
              style={{ minHeight: 'unset' }}
              className="inline-flex items-center justify-center bg-[#0B192C] hover:bg-[#EAB308] hover:text-[#0B192C] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-1.5 sm:py-2 rounded-md shadow-sm transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              Know More
            </button>
          </div>
        </div>
      </div>

      {/* ================= MAIN GLASS NAVIGATION BAR ================= */}
      <div
        className={`w-full transition-all duration-300 ease-in-out px-2.5 sm:px-6 lg:px-8 apple-glass-header ${
          isScrolled
            ? 'bg-[#0B192C]/95 border-b border-white/[0.15] shadow-[0_12px_36px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.2)] py-2 sm:py-2.5'
            : 'bg-[#0B192C]/80 border-b border-white/[0.1] shadow-[0_4px_24px_rgba(0,0,0,0.18),inset_0_1px_0_0_rgba(255,255,255,0.15)] py-2.5 sm:py-3.5 md:py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        
        {/* Alphasure Brand Logo */}
        <a 
          href="#" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="transition-transform duration-200 hover:scale-105 flex-shrink-0 cursor-pointer"
        >
          <AlphasureLogo />
        </a>

        {/* Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 flex-nowrap justify-center">
          
          {/* HOME */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`text-white text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
              activePage === 'home'
                ? 'border-b-2 border-white text-white'
                : 'text-white/90 hover:text-white hover:border-b-2 hover:border-white/60'
            }`}
          >
            HOME
          </a>

          {/* REGISTER YOUR BUSINESS Dropdown */}
          <div 
            className="relative py-2"
            onMouseEnter={handleRegisterEnter}
            onMouseLeave={handleRegisterLeave}
          >
            <button
              onClick={() => {
                setIsAccountingOpen(false);
                setIsAboutOpen(false);
                setIsRegisterOpen(!isRegisterOpen);
              }}
              className={`text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
                isRegisterOpen || activePage === 'pvt-ltd' || activePage === 'opc' || activePage === 'llp' || activePage === 'secretarial'
                  ? 'text-white font-black border-b-2 border-white' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              REGISTER YOUR BUSINESS
            </button>

            {/* Register Your Business Menu Card */}
            <div 
              style={{
                width: '390px',
                maxWidth: '92vw',
                left: '-16px',
              }}
              className={`absolute top-full pt-3 z-50 transition-all duration-200 ease-out ${
                isRegisterOpen 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <div 
                style={{ height: '14px', top: '-14px', left: 0, right: 0 }}
                className="absolute" 
              />

              <div 
                style={{
                  borderRadius: '20px',
                  boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(226, 232, 240, 0.95)',
                  backgroundColor: '#ffffff',
                  padding: '18px 20px',
                }}
                className="select-none"
              >
                {/* Top Header Bar */}
                <div 
                  style={{
                    paddingBottom: '12px',
                    marginBottom: '10px',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <span style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748B' }}>
                    Corporate Registration & Compliance
                  </span>
                </div>

                {/* Single-Column List View (No Icons) */}
                <div className="flex flex-col gap-1">
                  {registerSubmenu.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setIsRegisterOpen(false);
                        if (onNavigate) onNavigate(item.id);
                      }}
                      style={{ minHeight: 'unset' }}
                      className="group/item flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-all duration-150 text-left cursor-pointer w-full"
                    >
                      <div className="flex flex-col min-w-0">
                        <span 
                          style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }} 
                          className="group-hover/item:text-[#EAB308] transition-colors"
                        >
                          {item.name}
                        </span>
                        <span 
                          style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}
                          className="group-hover/item:text-slate-700 transition-colors"
                        >
                          {item.subheading}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover/item:text-[#EAB308] transform transition-all duration-150 group-hover/item:translate-x-0.5 shrink-0 ml-3" />
                    </button>
                  ))}
                </div>

                {/* Bottom Guidance Footer Strip */}
                <div 
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid #f1f5f9',
                  }}
                >
                  <button
                    onClick={() => {
                      setIsRegisterOpen(false);
                      if (onOpenModal) onOpenModal();
                    }}
                    style={{ minHeight: 'unset' }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-50 hover:bg-yellow-100 border border-yellow-200/80 text-[#EAB308] font-bold text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    <span>Talk to an Expert Advisor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ACCOUNTING & COMPLIANCE Dropdown */}
          <div 
            className="relative py-2"
            onMouseEnter={handleAccountingEnter}
            onMouseLeave={handleAccountingLeave}
          >
            <button
              onClick={() => {
                setIsRegisterOpen(false);
                setIsAboutOpen(false);
                setIsAccountingOpen(!isAccountingOpen);
              }}
              className={`text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
                isAccountingOpen || activePage === 'periodic-accounting' || activePage === 'real-time-accounting' || activePage === 'controller-services' || activePage === 'gst-tds-compliance'
                  ? 'text-white font-black border-b-2 border-white' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              ACCOUNTING & COMPLIANCE
            </button>

            {/* Accounting and Compliance Menu Card */}
            <div 
              style={{
                width: '390px',
                maxWidth: '92vw',
                left: '-16px',
              }}
              className={`absolute top-full pt-3 z-50 transition-all duration-200 ease-out ${
                isAccountingOpen 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <div 
                style={{ height: '14px', top: '-14px', left: 0, right: 0 }}
                className="absolute" 
              />

              <div 
                style={{
                  borderRadius: '20px',
                  boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(226, 232, 240, 0.95)',
                  backgroundColor: '#ffffff',
                  padding: '18px 20px',
                }}
                className="select-none"
              >
                {/* Top Header Bar */}
                <div 
                  style={{
                    paddingBottom: '12px',
                    marginBottom: '10px',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <span style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748B' }}>
                    Accounting, Bookkeeping & Tax Compliance
                  </span>
                </div>

                {/* Single-Column List View (No Icons) */}
                <div className="flex flex-col gap-1">
                  {accountingSubmenu.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setIsAccountingOpen(false);
                        if (onNavigate) onNavigate(item.id);
                      }}
                      style={{ minHeight: 'unset' }}
                      className="group/item flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-all duration-150 text-left cursor-pointer w-full"
                    >
                      <div className="flex flex-col min-w-0">
                        <span 
                          style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }} 
                          className="group-hover/item:text-[#EAB308] transition-colors"
                        >
                          {item.name}
                        </span>
                        <span 
                          style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}
                          className="group-hover/item:text-slate-700 transition-colors"
                        >
                          {item.subheading}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover/item:text-[#EAB308] transform transition-all duration-150 group-hover/item:translate-x-0.5 shrink-0 ml-3" />
                    </button>
                  ))}
                </div>

                {/* Bottom Guidance Footer Strip */}
                <div 
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid #f1f5f9',
                  }}
                >
                  <button
                    onClick={() => {
                      setIsAccountingOpen(false);
                      if (onOpenModal) onOpenModal();
                    }}
                    style={{ minHeight: 'unset' }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-50 hover:bg-yellow-100 border border-yellow-200/80 text-[#EAB308] font-bold text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    <span>Schedule Free Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Links Before About */}
          {otherNavLinksBefore.map((link) => {
            const isActive = activePage === link.page;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.page)}
                className={`text-white text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-b-2 border-white text-white'
                    : 'text-white/90 hover:text-white hover:border-b-2 hover:border-white/60'
                }`}
              >
                {link.name}
              </a>
            );
          })}

          {/* ABOUT Dropdown */}
          <div 
            className="relative py-2"
            onMouseEnter={handleAboutEnter}
            onMouseLeave={handleAboutLeave}
          >
            <button
              onClick={() => {
                setIsRegisterOpen(false);
                setIsAccountingOpen(false);
                setIsAboutOpen(!isAboutOpen);
              }}
              className={`text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
                isAboutOpen || activePage === 'about' || activePage === 'careers'
                  ? 'text-white font-black border-b-2 border-white' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              ABOUT
            </button>

            {/* About Dropdown Menu Card */}
            <div 
              style={{
                width: '320px',
                maxWidth: '92vw',
                left: '-16px',
              }}
              className={`absolute top-full pt-3 z-50 transition-all duration-200 ease-out ${
                isAboutOpen 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <div 
                style={{ height: '14px', top: '-14px', left: 0, right: 0 }}
                className="absolute" 
              />

              <div 
                style={{
                  borderRadius: '20px',
                  boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(226, 232, 240, 0.95)',
                  backgroundColor: '#ffffff',
                  padding: '16px 18px',
                }}
                className="select-none"
              >
                {/* Single-Column List View (No Icons) */}
                <div className="flex flex-col gap-1">
                  {aboutSubmenu.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setIsAboutOpen(false);
                        if (onNavigate) onNavigate(item.id);
                      }}
                      style={{ minHeight: 'unset' }}
                      className="group/item flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-all duration-150 text-left cursor-pointer w-full"
                    >
                      <div className="flex flex-col min-w-0">
                        <span 
                          style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }} 
                          className="group-hover/item:text-[#EAB308] transition-colors"
                        >
                          {item.name}
                        </span>
                        <span 
                          style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}
                          className="group-hover/item:text-slate-700 transition-colors"
                        >
                          {item.subheading}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover/item:text-[#EAB308] transform transition-all duration-150 group-hover/item:translate-x-0.5 shrink-0 ml-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RESOURCES Dropdown */}
          <div 
            className="relative py-2"
            onMouseEnter={handleResourcesEnter}
            onMouseLeave={handleResourcesLeave}
          >
            <button
              onClick={() => {
                setIsRegisterOpen(false);
                setIsAccountingOpen(false);
                setIsAboutOpen(false);
                setIsResourcesOpen(!isResourcesOpen);
              }}
              className={`text-[10px] xl:text-[12px] font-bold tracking-wider transition-all duration-150 py-1 whitespace-nowrap cursor-pointer ${
                isResourcesOpen || activePage === 'resources' || activePage === 'blogs' || activePage === 'testimonials' || activePage === 'faqs'
                  ? 'text-white font-black border-b-2 border-white' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              RESOURCES
            </button>

            {/* Resources Dropdown Menu Card */}
            <div 
              style={{
                width: '310px',
                maxWidth: '92vw',
                right: '-16px',
              }}
              className={`absolute top-full pt-3 z-50 transition-all duration-200 ease-out ${
                isResourcesOpen 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <div 
                style={{ height: '14px', top: '-14px', left: 0, right: 0 }}
                className="absolute" 
              />

              <div 
                style={{
                  borderRadius: '20px',
                  boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(226, 232, 240, 0.95)',
                  backgroundColor: '#ffffff',
                  padding: '16px 18px',
                }}
                className="select-none"
              >
                <div className="flex flex-col gap-1">
                  {resourcesSubmenu.map((item) => {
                    const isSubActive = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setIsResourcesOpen(false);
                          if (onNavigate) onNavigate(item.id);
                        }}
                        style={{ minHeight: 'unset' }}
                        className={`group/item flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-150 text-left cursor-pointer w-full ${
                          isSubActive
                            ? 'bg-yellow-50/70'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex flex-col min-w-0">
                          <span 
                            style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }} 
                            className="group-hover/item:text-[#EAB308] transition-colors"
                          >
                            {item.name}
                          </span>
                          <span 
                            style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}
                            className="group-hover/item:text-slate-700 transition-colors"
                          >
                            {item.subheading}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover/item:text-[#EAB308] transform transition-all duration-150 group-hover/item:translate-x-0.5 shrink-0 ml-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Right CTA Button (Desktop) */}
        <div className="hidden lg:block flex-shrink-0">
          <button
            onClick={onOpenModal}
            className="bg-[#EAB308] hover:bg-[#CA8A04] text-[#0B192C] text-[11px] xl:text-xs uppercase font-extrabold tracking-wider px-3.5 py-2.5 xl:px-6 xl:py-3 rounded-xl shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            TALK TO OUR TEAM
          </button>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button
            onClick={onOpenModal}
            className="bg-[#EAB308] hover:bg-[#CA8A04] text-[#0B192C] text-[10px] sm:text-xs uppercase font-extrabold px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl shadow-md shadow-yellow-500/25 active:scale-95 transition-all whitespace-nowrap cursor-pointer flex-shrink-0"
          >
            TALK TO TEAM
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/10 apple-glass-header border border-white/20 hover:bg-white/20 transition-colors shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] flex-shrink-0 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-4 sm:p-5 rounded-2xl bg-[#0B192C]/88 apple-glass-header border border-white/[0.15] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_20px_50px_rgba(0,0,0,0.5)] transition-all animate-fadeIn max-h-[calc(100vh-90px)] overflow-y-auto">
          <nav className="flex flex-col gap-2.5">
            {/* HOME */}
            <a
              href="#"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleNavClick(e, 'home');
              }}
              className="text-xs sm:text-sm font-bold tracking-wider py-2 px-3 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            >
              HOME
            </a>

            {/* REGISTER YOUR BUSINESS Accordion in Mobile */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileRegisterOpen(!mobileRegisterOpen)}
                className="text-left text-xs sm:text-sm font-bold tracking-wider py-2.5 px-3 rounded-lg text-white/95 hover:text-white hover:bg-white/10 cursor-pointer flex items-center justify-between"
              >
                <span>REGISTER YOUR BUSINESS</span>
                <span className="text-[10px] text-yellow-400 bg-yellow-500/20 px-2 py-0.5 rounded-full font-bold">
                  {mobileRegisterOpen ? 'Close' : 'View Options'}
                </span>
              </button>

              {mobileRegisterOpen && (
                <div className="pl-2 py-1.5 flex flex-col gap-1.5 bg-white/5 rounded-xl my-1 border border-white/10">
                  {registerSubmenu.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onNavigate) onNavigate(item.id);
                        }}
                        className="text-left p-2.5 rounded-lg hover:bg-white/10 flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="text-[#EAB308] shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-[#EAB308] transition-colors">{item.name}</div>
                          <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                            <span>{item.subheading}</span>
                            <ArrowRight className="w-3 h-3 text-[#EAB308]" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ACCOUNTING & COMPLIANCE Accordion in Mobile */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileAccountingOpen(!mobileAccountingOpen)}
                className="text-left text-xs sm:text-sm font-bold tracking-wider py-2.5 px-3 rounded-lg text-white/95 hover:text-white hover:bg-white/10 cursor-pointer flex items-center justify-between"
              >
                <span>ACCOUNTING & COMPLIANCE</span>
                <span className="text-[10px] text-blue-400 bg-blue-500/20 px-2 py-0.5 rounded-full font-bold">
                  {mobileAccountingOpen ? 'Close' : 'View Options'}
                </span>
              </button>

              {mobileAccountingOpen && (
                <div className="pl-2 py-1.5 flex flex-col gap-1.5 bg-white/5 rounded-xl my-1 border border-white/10">
                  {accountingSubmenu.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onNavigate) onNavigate(item.id);
                        }}
                        className="text-left p-2.5 rounded-lg hover:bg-white/10 flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="text-[#2563EB] shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-[#2563EB] transition-colors">{item.name}</div>
                          <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                            <span>{item.subheading}</span>
                            <ArrowRight className="w-3 h-3 text-[#2563EB]" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Links Before About */}
            {otherNavLinksBefore.map((link) => {
              const isActive = activePage === link.page;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleNavClick(e, link.page);
                  }}
                  className={`text-xs sm:text-sm font-bold tracking-wider py-2 px-3 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white bg-white/15'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            {/* ABOUT Accordion in Mobile */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                className="text-left text-xs sm:text-sm font-bold tracking-wider py-2.5 px-3 rounded-lg text-white/95 hover:text-white hover:bg-white/10 cursor-pointer flex items-center justify-between"
              >
                <span>ABOUT</span>
                <span className="text-[10px] text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full font-bold">
                  {mobileAboutOpen ? 'Close' : 'View Options'}
                </span>
              </button>

              {mobileAboutOpen && (
                <div className="pl-2 py-1.5 flex flex-col gap-1.5 bg-white/5 rounded-xl my-1 border border-white/10">
                  {aboutSubmenu.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onNavigate) onNavigate(item.id);
                        }}
                        className="text-left p-2.5 rounded-lg hover:bg-white/10 flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="text-[#D97706] shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-[#D97706] transition-colors">{item.name}</div>
                          <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                            <span>{item.subheading}</span>
                            <ArrowRight className="w-3 h-3 text-[#D97706]" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* RESOURCES Accordion in Mobile */}
            <div className="flex flex-col">
              <button
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="text-left text-xs sm:text-sm font-bold tracking-wider py-2.5 px-3 rounded-lg text-white/95 hover:text-white hover:bg-white/10 cursor-pointer flex items-center justify-between"
              >
                <span>RESOURCES</span>
                <span className="text-[10px] text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full font-bold">
                  {mobileResourcesOpen ? 'Close' : 'View Subpages'}
                </span>
              </button>

              {mobileResourcesOpen && (
                <div className="pl-2 py-1.5 flex flex-col gap-1.5 bg-white/5 rounded-xl my-1 border border-white/10">
                  {resourcesSubmenu.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onNavigate) onNavigate(item.id);
                        }}
                        className="text-left p-2.5 rounded-lg hover:bg-white/10 flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="text-[#EAB308] shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-[#EAB308] transition-colors">{item.name}</div>
                          <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                            <span>{item.subheading}</span>
                            <ArrowRight className="w-3 h-3 text-[#EAB308]" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="w-full bg-[#EAB308] hover:bg-[#CA8A04] text-[#0B192C] text-xs uppercase font-bold tracking-wider py-3 rounded-xl shadow-md shadow-yellow-500/25 text-center flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <PhoneCall size={14} />
                TALK TO OUR TEAM
              </button>
            </div>
          </nav>
        </div>
      )}
      </div>
    </header>
  );
}

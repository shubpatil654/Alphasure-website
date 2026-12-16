import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GlobalReachIndustriesSection from './components/GlobalReachIndustriesSection';
import ServicesSection from './components/ServicesSection';
import ServicesBentoHubSection from './components/ServicesBentoHubSection';
import PuzzleSection from './components/PuzzleSection';
import LeaderSection from './components/LeaderSection';
import WhatSetsUsApartSection from './components/WhatSetsUsApartSection';
import SoftwareNetworkSection from './components/SoftwareNetworkSection';
import GettingStartedSection from './components/GettingStartedSection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import RequestCallModal from './components/RequestCallModal';
import PrivateLimitedPage from './components/PrivateLimitedPage';
import OnePersonCompanyPage from './components/OnePersonCompanyPage';
import LimitedLiabilityPartnershipPage from './components/LimitedLiabilityPartnershipPage';
import SecretarialCompliancePage from './components/SecretarialCompliancePage';
import PeriodicAccountingPage from './components/PeriodicAccountingPage';
import RealTimeAccountingPage from './components/RealTimeAccountingPage';
import ControllerServicesPage from './components/ControllerServicesPage';
import GstTdsCompliancePage from './components/GstTdsCompliancePage';
import PricingPage from './components/PricingPage';
import AboutPage from './components/AboutPage';
import CareersPage from './components/CareersPage';
import EverythingElsePage from './components/EverythingElsePage';
import BlogsPage from './components/BlogsPage';
import TestimonialsPage from './components/TestimonialsPage';
import FaqPage from './components/FaqPage';
import AdminPage from './components/AdminPage';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activePage, setActivePage] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      const validPages = [
        'pvt-ltd', 'opc', 'llp', 'secretarial', 
        'periodic-accounting', 'real-time-accounting', 'controller-services', 'gst-tds-compliance', 
        'pricing', 'about', 'careers', 'everything-else',
        'resources', 'blogs', 'testimonials', 'faqs', 'admin'
      ];
      if (validPages.includes(hash)) return hash;
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get('page');
      if (pageParam && validPages.includes(pageParam)) return pageParam;
    }
    return 'home';
  });

  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActivePage(hash);
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page === 'home') {
      window.history.pushState(null, '', window.location.pathname);
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activePage === 'admin') {
    return <AdminPage onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen w-full relative bg-[#0e1726] text-white flex flex-col justify-between selection:bg-[#FA5A16] selection:text-white overflow-x-clip">
      {/* Top Fixed Translucent Glass Navbar */}
      <Navbar 
        onOpenModal={() => setModalOpen(true)} 
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main className="relative flex-1">
        {activePage === 'pvt-ltd' ? (
          <PrivateLimitedPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'opc' ? (
          <OnePersonCompanyPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'llp' ? (
          <LimitedLiabilityPartnershipPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'secretarial' ? (
          <SecretarialCompliancePage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'periodic-accounting' ? (
          <PeriodicAccountingPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'real-time-accounting' ? (
          <RealTimeAccountingPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'controller-services' ? (
          <ControllerServicesPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'gst-tds-compliance' ? (
          <GstTdsCompliancePage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'pricing' ? (
          <PricingPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'about' ? (
          <AboutPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'careers' ? (
          <CareersPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'everything-else' ? (
          <EverythingElsePage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'blogs' || activePage === 'resources' ? (
          <BlogsPage onOpenModal={() => setModalOpen(true)} onNavigate={handleNavigate} />
        ) : activePage === 'testimonials' ? (
          <TestimonialsPage onOpenModal={() => setModalOpen(true)} />
        ) : activePage === 'faqs' ? (
          <FaqPage onOpenModal={() => setModalOpen(true)} />
        ) : (
          <>
            <Hero onOpenModal={() => setModalOpen(true)} onNavigate={handleNavigate} />
            <ServicesSection onOpenModal={() => setModalOpen(true)} onNavigate={handleNavigate} />
            <ServicesBentoHubSection onOpenModal={() => setModalOpen(true)} onNavigate={handleNavigate} />
            <PuzzleSection />
            <SoftwareNetworkSection />
            <GettingStartedSection onOpenModal={() => setModalOpen(true)} />
            <WhatSetsUsApartSection />
            <GlobalReachIndustriesSection />
            <LeaderSection />
            <ReviewsSection />
            <FaqSection onOpenModal={() => setModalOpen(true)} />
          </>
        )}
      </main>

      {/* Website Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} onNavigate={setActivePage} />

      {/* Interactive Request Call Modal */}
      <RequestCallModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

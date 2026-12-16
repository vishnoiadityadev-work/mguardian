import React, { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroUI, { WhoWeAreSection } from './components/sections/HeroUI';
import MorphUI from './components/sections/MorphUI';
import ServicesUI from './components/sections/ServicesUI';
import CareersUI from './components/sections/CareersUI';
import ContactUI from './components/sections/ContactUI';
import ServicesPage from './components/pages/ServicesPage';
import ServiceDetailPage from './components/pages/ServiceDetailPage';
import MetamorphosysPage from './components/pages/MetamorphosysPage';
import AboutPage from './components/pages/AboutPage';
import CareersPage from './components/pages/CareersPage';
import ContactPage from './components/pages/ContactPage';
import PrivacyPage from './components/pages/PrivacyPage';
import TermsPage from './components/pages/TermsPage';
import NotFoundPage from './components/pages/NotFoundPage';
import CookieConsent from './components/common/CookieConsent';
import { VertexClosingCTA, VertexSpacerBand } from './components/common/VertexArchitecture';
import { useBlueprintScroll } from './motion/useBlueprintScroll';
import { useScrollReveal } from './motion/useScrollReveal';
import { PAGE_PATHS, getPageFromPath, getServicePath, getServiceSlugFromPath } from './navigation/sectionHistory';
import './styles/reference-design.css';
import './styles/mobile.css';
import './styles/blueprint-flow.css';

function resolveInitialPage(initialPage) {
  if (initialPage) return initialPage;
  if (typeof window !== 'undefined') {
    return getPageFromPath(window.location.pathname);
  }
  return 'home';
}

function resolveInitialServiceSlug(initialPage) {
  if (typeof window !== 'undefined') {
    return getServiceSlugFromPath(window.location.pathname);
  }
  return initialPage === 'service-detail' ? 'business-consultation-assessment' : null;
}

export default function App({ initialPage }) {
  const main = useRef(null);
  const [activePage, setActivePage] = useState(() => resolveInitialPage(initialPage));
  const [activeServiceSlug, setActiveServiceSlug] = useState(() => resolveInitialServiceSlug(initialPage));

  useBlueprintScroll(main, activePage);
  useScrollReveal(activePage);

  useEffect(() => {
    function handlePopState() {
      setActivePage(getPageFromPath(window.location.pathname));
      setActiveServiceSlug(getServiceSlugFromPath(window.location.pathname));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToServiceDetail = useCallback((slug, event) => {
    event?.preventDefault();
    const targetPath = getServicePath(slug);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: 'service-detail', slug }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    setActiveServiceSlug(slug);
    setActivePage('service-detail');
  }, []);

  const navigateToPage = useCallback((pageKey, event) => {
    event?.preventDefault();
    const targetPath = PAGE_PATHS[pageKey] || '/';
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: pageKey }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    setActivePage(pageKey);
  }, []);

  const navigateToHomeSection = useCallback((sectionId, event) => {
    if (activePage === 'home') return;
    event?.preventDefault();
    if (typeof window !== 'undefined') {
      const targetUrl = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
      window.history.pushState({ page: 'home', sectionId }, '', targetUrl);
    }
    setActivePage('home');
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!sectionId || sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }
  }, [activePage]);

  function renderPage() {
    switch (activePage) {
      case 'services':
        return (
          <ServicesPage
            onBackHome={navigateToHomeSection}
            onNavigatePage={navigateToPage}
            onOpenServiceDetail={navigateToServiceDetail}
          />
        );
      case 'service-detail':
        return (
          <ServiceDetailPage
            serviceSlug={activeServiceSlug}
            onBackHome={navigateToHomeSection}
            onNavigatePage={navigateToPage}
            onOpenServiceDetail={navigateToServiceDetail}
          />
        );
      case 'products':
      case 'metamorphosys':
        return (
          <MetamorphosysPage
            onBackHome={navigateToHomeSection}
            onRequestDemo={(_, event) => navigateToPage('contact', event)}
          />
        );
      case 'about':
        return <AboutPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
      case 'careers':
        return <CareersPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
      case 'contact':
        return <ContactPage onBackHome={navigateToHomeSection} />;
      case 'privacy':
        return <PrivacyPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
      case 'terms':
        return <TermsPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
      case 'not-found':
        return <NotFoundPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
      default:
        return (
          <main className="site-main" ref={main}>
            <HeroUI onNavigatePage={navigateToPage} />
            <VertexSpacerBand />
            <ServicesUI
              onOpenServices={(e) => navigateToPage('services', e)}
              onOpenServiceDetail={navigateToServiceDetail}
            />
            <VertexSpacerBand />
            <MorphUI onOpenAbout={(e) => navigateToPage('about', e)} onNavigatePage={navigateToPage} />
            <VertexSpacerBand />
            <CareersUI onOpenCareers={(e) => navigateToPage('careers', e)} onNavigatePage={navigateToPage} />
            <VertexSpacerBand />
            <WhoWeAreSection />
            <VertexSpacerBand />
            <ContactUI onOpenContact={(e) => navigateToPage('contact', e)} />
            <VertexSpacerBand />
            <VertexClosingCTA />
          </main>
        );
    }
  }

  return (
    <div className="site-shell">
      <Navbar
        activePage={activePage}
        onNavigateSection={navigateToHomeSection}
        onNavigatePage={navigateToPage}
      />

      <div key={activePage} className="page-transition-stage relative z-[2]">
        {renderPage()}
      </div>

      <Footer
        activePage={activePage}
        onNavigateSection={activePage !== 'home' ? navigateToHomeSection : undefined}
        onNavigatePage={navigateToPage}
      />
      <CookieConsent activePage={activePage} onNavigatePage={navigateToPage} />
    </div>
  );
}

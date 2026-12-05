import React, { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroUI from './components/sections/HeroUI';
import MorphUI from './components/sections/MorphUI';
import ServicesUI from './components/sections/ServicesUI';
import ProductsUI from './components/sections/ProductsUI';
import CareersUI from './components/sections/CareersUI';
import ContactUI from './components/sections/ContactUI';
import ServicesPage from './components/pages/ServicesPage';
import MetamorphosysPage from './components/pages/MetamorphosysPage';
import AboutPage from './components/pages/AboutPage';
import CareersPage from './components/pages/CareersPage';
import ContactPage from './components/pages/ContactPage';
import { VertexClosingCTA, VertexSpacerBand } from './components/common/VertexArchitecture';
import { useBlueprintScroll } from './motion/useBlueprintScroll';
import { useScrollReveal } from './motion/useScrollReveal';
import { PAGE_PATHS, getPageFromPath } from './navigation/sectionHistory';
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

export default function App({ initialPage }) {
  const main = useRef(null);
  const [activePage, setActivePage] = useState(() => resolveInitialPage(initialPage));

  useBlueprintScroll(main, activePage);
  useScrollReveal(activePage);

  useEffect(() => {
    function handlePopState() {
      setActivePage(getPageFromPath(window.location.pathname));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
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
        return <ServicesPage onBackHome={navigateToHomeSection} onNavigatePage={navigateToPage} />;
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
      default:
        return (
          <main className="site-main" ref={main}>
            <HeroUI />
            <VertexSpacerBand />
            <ServicesUI onOpenServices={(e) => navigateToPage('services', e)} />
            <VertexSpacerBand />
            <ProductsUI onOpenMetamorphosys={(e) => navigateToPage('metamorphosys', e)} />
            <VertexSpacerBand />
            <MorphUI onOpenAbout={(e) => navigateToPage('about', e)} />
            <VertexSpacerBand />
            <CareersUI onOpenCareers={(e) => navigateToPage('careers', e)} />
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
      <Navbar activePage={activePage} onNavigateSection={navigateToHomeSection} />

      <div key={activePage} className="page-transition-stage">
        {renderPage()}
      </div>

      <Footer
        activePage={activePage}
        onNavigateSection={activePage !== 'home' ? navigateToHomeSection : undefined}
        onNavigatePage={navigateToPage}
      />
    </div>
  );
}

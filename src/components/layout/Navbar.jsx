import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import guardianCrest from '../../assets/guardian-crest.png';
import guardianBanner from '../../assets/guardian-banner.png';
import { sectionIdFromHash, sectionIdFromPath, sectionLinks } from '../../navigation/sectionHistory.js';

export default function Navbar({ activePage = 'home', onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');
  const menuToggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const navHeader = header.current;
    const rootStyle = document.documentElement.style;
    let headerHeight = 0;
    let frame = 0;
    let lastId;

    function updateCurrentSection() {
      frame = 0;
      if (activePage !== 'home') return;
      const sections = sectionLinks.map(([id]) => document.getElementById(id)).filter(Boolean);
      const readingLine = headerHeight + 24;
      const scroller = document.scrollingElement;
      const atEnd = scroller && scroller.scrollTop > 0 &&
        scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 2;
      const section = atEnd
        ? sections.at(-1)
        : sections.findLast((part) => part.getBoundingClientRect().top <= readingLine) ?? sections[0];
      if (section && section.id !== lastId) {
        lastId = section.id;
        setCurrentSection(section.id);
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateCurrentSection);
    }

    function syncHeaderSize() {
      const height = navHeader.offsetHeight;
      if (height !== headerHeight) {
        headerHeight = height;
        rootStyle.setProperty('--site-header-height', height + 'px');
      }
      scheduleUpdate();
    }

    syncHeaderSize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncHeaderSize) : null;
    observer?.observe(navHeader);
    if (activePage === 'home') {
      // Scroll to bookmarks or dedicated page sections once React has rendered it.
      const pathTarget = sectionIdFromPath(window.location.pathname);
      const hashTarget = sectionIdFromHash(window.location.hash);
      const targetId = pathTarget || hashTarget;
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
        setCurrentSection(targetId);
      }
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', syncHeaderSize);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      rootStyle.removeProperty('--site-header-height');
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', syncHeaderSize);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [activePage]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsidePress(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener('pointerdown', handleOutsidePress, { passive: true });
    return () => document.removeEventListener('pointerdown', handleOutsidePress);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleNavClick(sectionId, event) {
    closeMenu();
    if (activePage !== 'home' && onNavigateSection) {
      onNavigateSection(sectionId, event);
    }
  }

  function handleBrandClick(event) {
    closeMenu();
    if (activePage !== 'home' && onNavigateSection) {
      onNavigateSection('home', event);
      return;
    }
    if (typeof window !== 'undefined') {
      event.preventDefault();
      if (window.location.hash || window.location.pathname !== '/') {
        try {
          if (window.location.protocol !== 'file:') {
            window.history.pushState({ page: 'home' }, '', '/');
          } else if (window.location.hash) {
            window.history.replaceState({ page: 'home' }, '', window.location.pathname + window.location.search);
          }
        } catch {
          // Ignore origin history errors on standalone file:// previews.
        }
      }
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function handleBlur(event) {
    if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    setMenuOpen(false);
    menuToggle.current?.focus();
  }

  const displayedSection =
    activePage === 'metamorphosys' ? 'products' : activePage === 'home' ? currentSection : activePage;
  const hashPrefix = activePage === 'home' ? '#' : '/#';

  return (
    <header className="site-header" ref={header}>
      {menuOpen && (
        <div
          className="site-menu-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}
      <nav aria-label="Main navigation" onKeyDown={handleKeyDown} onBlur={handleBlur} className="site-navbar">
        <a href="/" onClick={handleBrandClick}
          className="site-brand"
          aria-label="The Guardian Corp, home">
          <img src={guardianCrest} width={309} height={326} alt="" className="site-brand-crest" />
          <img src={guardianBanner} width={1024} height={137} alt="The Guardian Corp" className="site-brand-banner" />
        </a>

        <button type="button" className="site-menu-toggle"
          ref={menuToggle} aria-controls="site-nav-links" aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Menu'}
          onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} strokeWidth={2.2} aria-hidden="true" /> : <Menu size={20} strokeWidth={2.2} aria-hidden="true" />}
        </button>

        <div className="site-nav-drawer" data-menu-open={menuOpen}>
          <div id="site-nav-links" data-menu-open={menuOpen} className="site-nav-links">
            {sectionLinks.map(([section, label]) => (
              <a key={section} href={hashPrefix + section} onClick={(event) => handleNavClick(section, event)}
                aria-current={displayedSection === section ? 'location' : undefined}>
                {label}
              </a>
            ))}
          </div>

          <a href={hashPrefix + 'contact'} onClick={(event) => handleNavClick('contact', event)} className="site-nav-cta site-button site-button--outline">
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import brandLogo from '../../assets/brand-logo.png';
import { sectionIdFromHash, sectionIdFromPath, sectionLinks } from '../../navigation/sectionHistory.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');
  const menuToggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = sectionLinks.map(([id]) => document.getElementById(id)).filter(Boolean);
    const navHeader = header.current;
    const rootStyle = document.documentElement.style;
    let headerHeight = 0;
    let frame = 0;
    let lastId;

    function updateCurrentSection() {
      frame = 0;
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
    // Scroll to bookmarks or dedicated page sections once React has rendered it.
    const pathTarget = sectionIdFromPath(window.location.pathname);
    const hashTarget = sectionIdFromHash(window.location.hash);
    const targetId = pathTarget || hashTarget;
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
      setCurrentSection(targetId);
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
  }, []);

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

  function handleBlur(event) {
    if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    setMenuOpen(false);
    menuToggle.current?.focus();
  }

  return (
    <header className="site-header" ref={header}>
      <nav aria-label="Main navigation" onKeyDown={handleKeyDown} onBlur={handleBlur} className="site-navbar">
        <a href="#home" onClick={closeMenu}
          className="site-brand"
          aria-label="The Guardian Group LLC, home">
          <img src={brandLogo} width={1024} height={139}
            alt="The Guardian Group LLC - Your Guardian from Concept to Reality"
          />
        </a>

        <button type="button" className="site-menu-toggle"
          ref={menuToggle} aria-controls="site-nav-links" aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div id="site-nav-links" data-menu-open={menuOpen} className="site-nav-links">
          {sectionLinks.map(([section, label]) => (
            <a key={section} href={'#' + section} onClick={closeMenu}
              aria-current={currentSection === section ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" onClick={closeMenu} className="site-nav-cta site-button">
          Get Started
        </a>
      </nav>
    </header>
  );
}

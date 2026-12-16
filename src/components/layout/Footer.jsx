import React from 'react';
import { ArrowRight, Building2, Mail, MapPin, Phone } from 'lucide-react';
import guardianCrest from '../../assets/guardian-crest.png';
import guardianBanner from '../../assets/guardian-banner.png';
import { METAMORPHOSYS_PATH } from '../../navigation/sectionHistory';

export default function Footer({ activePage = 'home', onNavigateSection, onNavigatePage }) {
  const currentYear = new Date().getFullYear();
  const hashPrefix = activePage !== 'home' ? '/#' : '#';

  function handleSectionLink(sectionId, event) {
    if (onNavigateSection) {
      onNavigateSection(sectionId, event);
    }
  }

  function handlePageLink(pageKey, event) {
    onNavigatePage?.(pageKey, event);
  }

  return (
    <footer className="site-footer" id="site-footer">
      <div className="site-footer-container">
        {/* Top Editorial Brand Band */}
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <a
              href="/"
              onClick={(event) => handleSectionLink('home', event)}
              className="inline-flex items-center gap-2.5 mb-3"
              aria-label="The Guardian Corp home"
            >
              <img src={guardianCrest} width={34} height={36} alt="" className="h-9 w-auto object-contain" />
              <img
                src={guardianBanner}
                width={180}
                height={24}
                alt="The Guardian Corp"
                className="h-6 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="site-footer-tagline">
              Your Guardian from Concept to Reality. Project Management, IT Services, Project Finance, and
              Meta-Morphosys across India and the UAE.
            </p>
          </div>

          <div className="site-footer-top-actions">
            <a
              href="/contact"
              onClick={(event) => handlePageLink('contact', event)}
              className="site-footer-cta"
            >
              <span>Request Free Consultation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Structured Four-Column Directory */}
        <div className="site-footer-grid">
          <div className="site-footer-col">
            <h3 className="site-footer-title">UAE Office</h3>
            <ul className="site-footer-list">
              <li className="site-footer-item site-footer-item--address">
                <Building2 className="site-footer-icon" aria-hidden="true" />
                <span className="site-footer-entity">The Guardian Group LLC</span>
              </li>
              <li className="site-footer-item site-footer-item--address">
                <MapPin className="site-footer-icon" aria-hidden="true" />
                <span>Shams Business Center, Sharjah Media City Free Zone, Al Messaned, Sharjah, UAE</span>
              </li>
              <li className="site-footer-item">
                <Phone className="site-footer-icon" aria-hidden="true" />
                <a href="tel:+971508554700" className="site-footer-link num">
                  +971 508554700
                </a>
              </li>
              <li className="site-footer-item">
                <Mail className="site-footer-icon" aria-hidden="true" />
                <a href="mailto:nelson@theguardiancorp.com" className="site-footer-link break-all">
                  nelson@theguardiancorp.com
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-title">India Office</h3>
            <ul className="site-footer-list">
              <li className="site-footer-item site-footer-item--address">
                <Building2 className="site-footer-icon" aria-hidden="true" />
                <span className="site-footer-entity">The Guardian Corp</span>
              </li>
              <li className="site-footer-item site-footer-item--address">
                <MapPin className="site-footer-icon" aria-hidden="true" />
                <span>Pune, Maharashtra, India</span>
              </li>
              <li className="site-footer-item">
                <Phone className="site-footer-icon" aria-hidden="true" />
                <a href="tel:+919021538880" className="site-footer-link num">
                  +91 9021538880
                </a>
              </li>
              <li className="site-footer-item">
                <Phone className="site-footer-icon" aria-hidden="true" />
                <a href="tel:+919823170390" className="site-footer-link num">
                  +91 9823170390
                </a>
              </li>
              <li className="site-footer-item">
                <Mail className="site-footer-icon" aria-hidden="true" />
                <a href="mailto:contactus@theguardiancorp.com" className="site-footer-link break-all">
                  contactus@theguardiancorp.com
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-title">Explore</h3>
            <ul className="site-footer-links">
              <li>
                <a href={hashPrefix + 'about'} onClick={(event) => handleSectionLink('about', event)} className="site-footer-nav-link">
                  About Us
                </a>
              </li>
              <li>
                <a href={hashPrefix + 'services'} onClick={(event) => handleSectionLink('services', event)} className="site-footer-nav-link">
                  Services
                </a>
              </li>
              <li>
                <a href={METAMORPHOSYS_PATH} onClick={(event) => handlePageLink('metamorphosys', event)} className="site-footer-nav-link">
                  Meta-Morphosys
                </a>
              </li>
              <li>
                <a href={hashPrefix + 'careers'} onClick={(event) => handleSectionLink('careers', event)} className="site-footer-nav-link">
                  Careers
                </a>
              </li>
              <li>
                <a href={hashPrefix + 'contact'} onClick={(event) => handleSectionLink('contact', event)} className="site-footer-nav-link">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-title">Practice Areas</h3>
            <ul className="site-footer-links">
              <li>
                <a href="/services" onClick={(event) => handlePageLink('services', event)} className="site-footer-nav-link sm:whitespace-nowrap">
                  Business Consultation &amp; Assessment
                </a>
              </li>
              <li>
                <a href="/services" onClick={(event) => handlePageLink('services', event)} className="site-footer-nav-link">
                  Project Management
                </a>
              </li>
              <li>
                <a href="/services" onClick={(event) => handlePageLink('services', event)} className="site-footer-nav-link">
                  IT Services
                </a>
              </li>
              <li>
                <a href="/services" onClick={(event) => handlePageLink('services', event)} className="site-footer-nav-link">
                  Project Finance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Subtle Monochrome Social Row */}
        <div className="site-footer-bottom">
          <div className="site-footer-legal">
            <p>© {currentYear} The Guardian Group LLC</p>
            <p className="site-footer-slogan">Your Guardian from Concept to Reality.</p>
            <p className="mt-1 flex flex-wrap gap-3 text-xs">
              <a href="/privacy" onClick={(event) => handlePageLink('privacy', event)} className="site-footer-nav-link">
                Privacy Policy
              </a>
              <a href="/terms" onClick={(event) => handlePageLink('terms', event)} className="site-footer-nav-link">
                Terms &amp; Conditions
              </a>
            </p>
          </div>

          <div className="site-footer-social-row" aria-label="Social profiles">
            <a
              href="https://www.facebook.com/theguardiancorp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="site-footer-social-btn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/theguardiancorp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="site-footer-social-btn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://twitter.com/theguardiancorp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              title="Twitter"
              className="site-footer-social-btn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/theguardiancorp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="site-footer-social-btn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

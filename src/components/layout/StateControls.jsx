import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';

export default function StateControls() {
  const [selectedLoc, setSelectedLoc] = useState('uae');

  const locations = [
    { 
      id: 'uae', 
      label: 'UAE', 
      address: 'The Guardian Group LLC · Shams Business Center, Sharjah Media City Free Zone, Al Messaned, Sharjah, UAE',
      phone: '+971 508554700',
      email: 'nelson@theguardiancorp.com'
    },
    { 
      id: 'pune', 
      label: 'Pune', 
      address: 'The Guardian Corp · Pune, Maharashtra, India',
      phone: '+91 9021538880',
      email: 'contactus@theguardiancorp.com'
    },
    { 
      id: 'noida', 
      label: 'Noida', 
      address: 'The Guardian Corp · Noida, Uttar Pradesh, India',
      phone: '+91 9823170390',
      email: 'contactus@theguardiancorp.com'
    }
  ];

  const active = locations.find((l) => l.id === selectedLoc) || locations[0];

  const socialLinks = [
    {
      name: 'Facebook',
      handle: 'theguardiancorp',
      href: 'https://www.facebook.com/theguardiancorp',
      hoverColor: 'hover:text-[#1877F2] hover:bg-[#1877F2]/10 hover:border-[#1877F2]/30',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      handle: '@theguardiancorp',
      href: 'https://www.instagram.com/theguardiancorp',
      hoverColor: 'hover:text-[#E4405F] hover:bg-[#E4405F]/10 hover:border-[#E4405F]/30',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      name: 'Twitter (X)',
      handle: '@theguardiancorp',
      href: 'https://twitter.com/theguardiancorp',
      hoverColor: 'hover:text-[#0f1419] hover:bg-slate-100 hover:border-slate-400',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      handle: 'The Guardian Corp',
      href: 'https://www.linkedin.com/company/theguardiancorp',
      hoverColor: 'hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/30',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-surface glass-nav rounded-2xl px-4 md:px-6 py-2.5 sm:py-3 h-auto min-h-[56px] md:min-h-[60px] flex items-center justify-end gap-3 md:gap-4 shadow-xl border border-white/90 backdrop-blur-2xl text-slate-700">
        
        {/* 1. Social Media Links with Username After Logo */}
        <div className="site-footer-social flex items-center gap-1.5 md:gap-2 shrink-0">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} (${item.handle})`}
              title={`${item.name}: ${item.handle}`}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/75 hover:bg-white border border-white/95 text-slate-700 ${item.hoverColor} shadow-2xs hover:shadow-xs hover:scale-102 active:scale-95 transition-all text-[11px] font-bold shrink-0 group`}
            >
              <span className="shrink-0 transition-transform group-hover:scale-110">
                {item.icon}
              </span>
              <span className="hidden lg:inline text-[10.5px] font-semibold text-slate-600 group-hover:text-inherit">
                {item.handle}
              </span>
            </a>
          ))}
        </div>

        <div className="site-footer-divider h-5 w-px bg-slate-200/80 shrink-0 hidden sm:block" />

        {/* 2. Phone Contact */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${active.phone.replace(/\s+/g, '')}`}
            className="text-[11px] md:text-xs font-bold text-slate-800 hover:text-blue-600 inline-flex items-center gap-1.5 transition-colors px-1 py-0.5 rounded-lg hover:bg-blue-50/60"
            title={`Call ${active.label}: ${active.phone}`}
          >
            <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <Phone className="w-3 h-3" />
            </div>
            <span className="whitespace-nowrap">{active.phone}</span>
          </a>
        </div>

        <div className="site-footer-divider h-5 w-px bg-slate-200/80 shrink-0 hidden sm:block" />

        {/* 3. Address: UAE, Pune, Noida Selectors */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100/80 border border-slate-200/60 text-[10px] md:text-[11px] font-extrabold">
            {locations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                aria-pressed={selectedLoc === loc.id}
                onClick={() => setSelectedLoc(loc.id)}
                title={loc.address}
                className={`px-2.5 py-1 md:px-3 md:py-1 rounded-lg transition-all cursor-pointer ${
                  selectedLoc === loc.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>

          <div 
            title={active.address}
            className="w-7 h-7 rounded-xl bg-white/70 border border-white/90 flex items-center justify-center text-slate-500 hover:text-blue-600 cursor-help transition-colors shrink-0"
          >
            <MapPin className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
    </footer>
  );
}

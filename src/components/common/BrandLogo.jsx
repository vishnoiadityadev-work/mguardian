import React from 'react';

export default function BrandLogo({ className = "", id = "tgc-brand-logo" }) {
  return (
    <div id={id} className={`flex flex-col justify-center select-none ${className}`}>
      {/* Brand Title: The Guardian Group LLC */}
      <div className="font-serif font-extrabold text-xl sm:text-2xl md:text-[26px] tracking-tight leading-tight text-brand-gradient">
        The Guardian Group LLC
      </div>

      {/* Subtitle: Your Guardian from Concept to Reality */}
      <div className="font-serif italic text-xs sm:text-sm font-semibold tracking-normal text-brand-gradient -mt-0.5 leading-tight opacity-95">
        Your Guardian from Concept to Reality
      </div>
    </div>
  );
}

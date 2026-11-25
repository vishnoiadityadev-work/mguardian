import React from 'react';

const linework = {
  plan: [
    'M2 19H146L172 7H310L336 19H535L559 10H704L728 19H835',
    'M335 19H440L459 25H611L637 19H858L891 7H1040L1068 19H1198',
  ],
  layers: [
    'M2 19H105L135 8H322L350 19H495L523 7H692L716 19H845',
    'M349 19H471L496 25H650L680 19H888L914 9H1111L1140 19H1198',
  ],
  workflow: [
    'M2 19H196L226 8H424L450 19H545L575 7H755L781 19H878',
    'M449 19H530L553 25H722L747 19H895L920 7H1060L1085 19H1198',
  ],
};

export default function BlueprintTrace({ variant, sectionEdge = false }) {
  const [primary, secondary] = linework[variant];
  const trace = (
    <svg className="blueprint-trace" viewBox="0 0 1200 28" preserveAspectRatio="none" fill="none"
      aria-hidden="true" focusable="false" data-blueprint-track>
      <path className="blueprint-trace-guide" d="M2 19H1198" vectorEffect="non-scaling-stroke" />
      <path className="blueprint-trace-violet" d={primary} pathLength="100" vectorEffect="non-scaling-stroke" data-blueprint-draw />
      <path className="blueprint-trace-teal" d={secondary} pathLength="100" vectorEffect="non-scaling-stroke" data-blueprint-draw />
    </svg>
  );

  return sectionEdge ? <div className="home-inner blueprint-section-edge" aria-hidden="true">{trace}</div> : trace;
}

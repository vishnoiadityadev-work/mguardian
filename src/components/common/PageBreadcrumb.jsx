import React from 'react';
import { ArrowLeft } from 'lucide-react';

/**
 * Shared return link displayed at the top of dedicated section pages.
 */
export default function PageBreadcrumb({ sectionId, label = 'Back to Home Overview', onBackHome }) {
  return (
    <div className="meta-page-breadcrumb">
      <a
        href={`/#${sectionId}`}
        onClick={(event) => onBackHome?.(sectionId, event)}
        className="meta-back-link"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{label}</span>
      </a>
    </div>
  );
}

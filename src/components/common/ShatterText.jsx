import React from 'react';

// Keep the existing type treatment without creating a layer for every letter.
export default function ShatterText({ children, className = '', as: Component = 'span', gradient = false }) {
  if (Component === 'span' && !className && !gradient && typeof children === 'string') return children;
  const classes = gradient ? ('text-brand-gradient ' + className).trim() : className;
  return <Component className={classes || undefined}>{children}</Component>;
}

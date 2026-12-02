import React from 'react';

// Render clean single-voice display or inline typography without gradient text clipping.
export default function ShatterText({ children, className = '', as: Component = 'span', accent = false }) {
  if (Component === 'span' && !className && !accent && typeof children === 'string') return children;
  const classes = accent ? ('text-accent ' + className).trim() : className;
  return <Component className={classes || undefined}>{children}</Component>;
}

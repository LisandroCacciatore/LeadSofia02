import React from 'react';

export default function SectionTitle({ subtitle, title }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{subtitle}</span>
      <h2 className="text-4xl font-display font-medium text-primary mt-3">{title}</h2>
    </div>
  );
}

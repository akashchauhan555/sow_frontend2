import React from 'react';
import { Link } from 'react-router-dom';
import './brand.css';

// The supplied artwork already contains the company name and tagline.
export function BrandImage({ className = '' }) {
  return (
    <img
      className={['sow-brand-image', className].filter(Boolean).join(' ')}
      src="/story-of-walls-brand.webp"
      alt="Story of Walls — every space has a story"
      width="1200"
      height="628"
      decoding="async"
    />
  );
}

export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      aria-label="Story of Walls home"
      className={['logo sow-brand-link', className].filter(Boolean).join(' ')}
    >
      <BrandImage />
    </Link>
  );
}

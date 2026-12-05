import React from 'react';

/**
 * Logo Resmi SERIUS DESIGN dari Proposal Brand
 */
export default function SeriusLogo({ className = 'w-10 h-10' }) {
    return (
      <img
        src="/logo-serius.png?v=2"
        alt="Logo SERIUS DESIGN"
        className={`${className} object-contain`}
      />
    );
}

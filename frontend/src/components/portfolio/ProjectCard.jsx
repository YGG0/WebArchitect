'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function ProjectCard({ project }) {
    return (
      <Link
        href={`/portfolio/${project.slug}`}
        className="group relative block overflow-hidden cursor-pointer bg-black"
        style={{ aspectRatio: '4/3', borderRadius: 0 }}
      >
        {/* Full-bleed photo */}
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          loading="lazy"
          decoding="async"
        />

        {/* Always-visible bottom gradient — Privalia style */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.18) 45%, transparent 100%)',
          }}
        />

        {/* Category badge — top left */}
        <div
          className="absolute top-5 left-5 pointer-events-none"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '1.3px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.85)',
            background: 'rgba(0,0,0,0.42)',
            padding: '4px 10px',
            borderRadius: 0,
            backdropFilter: 'blur(4px)',
          }}
        >
          {project.category}
        </div>

        {/* Arrow icon — top right, appears on hover */}
        <div
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none"
          style={{ background: 'var(--color-primary)', borderRadius: 0 }}
        >
          <ArrowUpRight className="w-5 h-5 text-white" />
        </div>

        {/* Bottom info — always visible */}
        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6 pointer-events-none">
          <h3
            className="font-serif text-white mb-1 group-hover:text-[#FF4B34] transition-colors duration-300"
            style={{ fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.3px' }}
          >
            {project.title}
          </h3>

          <div
            className="flex items-center gap-2"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 400, color: 'rgba(255,255,255,0.65)', letterSpacing: '0px' }}
          >
            <MapPin className="w-3 h-3 shrink-0" style={{ color: 'var(--color-accent-2)' }} />
            <span>{project.location}</span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
            <span>{project.year}</span>
          </div>

          {/* Privalia hairline — appears on hover */}
          <div
            className="mt-3 w-0 group-hover:w-12 transition-all duration-500 ease-out"
            style={{ height: '1px', background: 'var(--color-accent-2)' }}
          />
        </div>
      </Link>
    );
}

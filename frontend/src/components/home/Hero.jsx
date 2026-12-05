'use client';
import React from 'react';
import Link from 'next/link';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/data/mockData';
import { useSiteSettings } from '@/lib/useSiteSettings';

export default function Hero() {
    const settings = useSiteSettings();

    const scrollToContent = () => {
        const el = document.getElementById('featured-portfolio');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const waHref = settings.whatsappNumber
        ? `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('Halo SPRIO Architect, saya ingin konsultasi desain arsitektur / interior impian saya.')}`
        : getWhatsAppUrl('Halo SPRIO Architect, saya ingin konsultasi desain arsitektur / interior impian saya.');

    return (
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
        {/* Background image with Privalia gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={settings.heroImage}
            alt={settings.heroTitle}
            className="w-full h-full object-cover object-center"
          />
          {/* Privalia-style gradient: dark top → light middle → dark bottom */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(color(srgb 0 0 0 / 0.38) 0%, color(srgb 0 0 0 / 0.08) 40%, color(srgb 0 0 0 / 0.45) 100%)',
              backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.45) 100%)'
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-12 text-center flex flex-col items-center justify-center gap-6">
          {/* Eyebrow label — Privalia heading-xs style */}
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.75)'
          }}>
            Arsitektur &amp; Desain Interior
          </span>

          {/* Main title — Privalia display-lg style */}
          <h1
            className="font-serif text-white select-none"
            style={{
              fontSize: 'clamp(52px, 8vw, 130px)',
              fontWeight: 500,
              lineHeight: 0.95,
              letterSpacing: '-0.65px',
            }}
          >
            {settings.heroTitle}
          </h1>

          {/* Subtitle — Privalia body-lg-loose */}
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontWeight: 300,
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.85)',
            maxWidth: '560px',
            letterSpacing: '0px',
          }}>
            {settings.heroSubtitle}
          </p>

          {/* CTA Buttons — Privalia sharp-corner style */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-privalia-filled"
            >
              <MessageCircle className="w-4 h-4" />
              Konsultasi Gratis
            </a>

            <Link
              href="/portfolio"
              className="btn-privalia-ghost"
            >
              Lihat Portofolio
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          aria-label="Scroll ke Portofolio"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
        >
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: '1.56px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.6)',
          }}>
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-white/60 group-hover:text-white animate-bounce transition-colors" />
        </button>
      </section>
    );
}

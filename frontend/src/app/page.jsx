'use client';
import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import ServicesSection from '@/components/home/ServicesSection';
import PackagesSection from '@/components/home/PackagesSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ScrollReveal from '@/components/common/ScrollReveal';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { ArrowRight, Compass, Layers, PenTool, ShieldCheck } from 'lucide-react';
import { useSiteSettings } from '@/lib/useSiteSettings';

const FEATURED_CATEGORIES = [
    { key: 'Villa', label: 'Villa Mewah & Resort' },
    { key: 'Rumah Tinggal', label: 'Rumah Tinggal Eksklusif' },
    { key: 'Komersial & Kantor', label: 'Komersial, Kantor & Cafe' },
    { key: 'Desain Interior', label: 'Desain Interior & Living Suite' },
];

const HOME_STATS = [
    { number: '15+', label: 'Tahun Pengalaman' },
    { number: '500+', label: 'Proyek Selesai' },
    { number: '98%', label: 'Kepuasan Klien' },
    { number: '24/7', label: 'Dukungan Konsultasi' },
];

const WORKFLOW_STEPS = [
    {
        step: '01',
        icon: <Compass className="w-5 h-5" />,
        title: 'Konsultasi & Survey',
        desc: 'Memahami kebutuhan ruang, gaya arsitektur, karakter lahan, serta target anggaran Anda.',
    },
    {
        step: '02',
        icon: <Layers className="w-5 h-5" />,
        title: 'Konsep & Denah 2D',
        desc: 'Penyusunan tata ruang optimal dengan sirkulasi udara alami dan pencahayaan tropis.',
    },
    {
        step: '03',
        icon: <PenTool className="w-5 h-5" />,
        title: 'Visualisasi 3D 4K',
        desc: 'Render fotorealistik eksterior dan interior agar Anda melihat hasil akhir sebelum dibangun.',
    },
    {
        step: '04',
        icon: <ShieldCheck className="w-5 h-5" />,
        title: 'Gambar Kerja & RAB',
        desc: 'Dokumen teknis lengkap Arsitektur, Struktur, MEP, dan estimasi biaya siap tender.',
    },
];

export default function HomePage() {
    const settings = useSiteSettings();
    return (
      <div className="min-h-screen flex flex-col bg-[#1e1e1e] text-[#f5f5f5]">
        <Navbar />

        <main className="flex-1">
          {/* Hero Section */}
          <Hero />

          {/* Studio Achievement Stats Strip — Privalia Color Blocking */}
          <section style={{ background: 'var(--color-primary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {HOME_STATS.map((stat, idx) => (
                  <div
                    key={idx}
                    className="py-8 px-6 text-center"
                    style={{ borderRight: idx < 3 ? '1px solid rgba(255,255,255,0.14)' : 'none' }}
                  >
                    <div
                      className="font-serif text-white mb-1"
                      style={{ fontSize: 'clamp(30px, 3vw, 40px)', fontWeight: 500, lineHeight: 1 }}
                    >
                      {stat.number}
                    </div>
                    <div
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '12px',
                        fontWeight: 500,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.72)',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Editorial Philosophy Intro — Dark Grey */}
          <section className="py-20" style={{ background: '#262626', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      color: '#B89768',
                      display: 'block',
                    }}
                  >
                    Filosofi Desain SERIUS DESIGN
                  </span>
                  <h2
                    className="font-serif text-white"
                    style={{
                      fontSize: 'clamp(32px, 4vw, 48px)',
                      fontWeight: 500,
                      lineHeight: 1.1,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    Keseimbangan Estetika Abadi &amp; Presisi Teknis
                  </h2>
                  <div style={{ width: '48px', height: '1px', background: '#B89768' }} />
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
                    Setiap hunian dan bangunan komersial kami rancang secara kustom — memadukan proporsi arsitektur klasik-modern, kenyamanan iklim tropis, dan ketepatan dokumen konstruksi.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="/tentang-kami" className="btn-privalia-ghost inline-flex items-center gap-2">
                      Kenali Studio Kami <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Architecture Portfolio Section — Dark Grey */}
          <section id="featured-portfolio" className="py-24 overflow-hidden" style={{ background: '#262626' }}>
            <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      color: '#B89768',
                      display: 'block',
                      marginBottom: '12px',
                    }}
                  >
                    Kurasi Karya Terbaik
                  </span>
                  <h2
                    className="font-serif tracking-tight text-white"
                    style={{ fontSize: 'clamp(34px, 4.5vw, 52px)', fontWeight: 500, lineHeight: 1.1 }}
                  >
                    {settings.homePortfolioTitle}
                  </h2>
                  <div className="mx-auto mt-5 mb-5" style={{ width: '48px', height: '1px', background: '#B89768' }} />
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.75)' }}>
                    {settings.homePortfolioDesc}
                  </p>
                </div>
              </ScrollReveal>

              {/* Per baris 4 gambar & per baris per kategori */}
              <div className="space-y-16">
                {FEATURED_CATEGORIES.map((cat, cIdx) => {
                  const categoryProjects = INITIAL_PROJECTS.filter((p) => p.category === cat.key).slice(0, 4);
                  return (
                    <div key={cat.key} className="space-y-6">
                      {/* Header Kategori */}
                      <ScrollReveal animation="fade-right" delay={cIdx * 50}>
                        <div
                          className="flex flex-col sm:flex-row sm:items-end justify-between pb-3 gap-2"
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.14)' }}
                        >
                          <div>
                            <h3 className="font-serif text-white" style={{ fontSize: 'clamp(24px, 2.5vw, 32px)', fontWeight: 500 }}>
                              {cat.label}
                            </h3>
                          </div>
                          <Link
                            href={`/portfolio?category=${encodeURIComponent(cat.key)}`}
                            className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '12px',
                              fontWeight: 600,
                              letterSpacing: '1.2px',
                              textTransform: 'uppercase',
                              color: '#B89768',
                            }}
                          >
                            Lihat Kategori Ini <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </ScrollReveal>

                      {/* 4 Gambar Per Baris */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        {categoryProjects.map((project, pIdx) => (
                          <ScrollReveal key={project.id} animation="fade-up" delay={pIdx * 60} duration={450}>
                            <ProjectCard project={project} />
                          </ScrollReveal>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* View Full Portfolio Button */}
              <ScrollReveal animation="fade-up" delay={200}>
                <div className="text-center mt-16 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.14)' }}>
                  <Link href="/portfolio" className="btn-privalia-filled inline-flex items-center gap-2">
                    Lihat Seluruh Portofolio <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* 4 Langkah Proses Kerja Arsitek */}
          <section className="py-24" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: '#B89768',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  Alur Kolaborasi
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: 'clamp(30px, 3.8vw, 42px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                >
                  Dari Ide Awal Hingga Siap Bangun
                </h2>
                <div className="mx-auto mt-4" style={{ width: '48px', height: '1px', background: 'var(--color-primary)' }} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0" style={{ border: '1px solid var(--color-hairline)', background: '#1e1e1e' }}>
                {WORKFLOW_STEPS.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-8 space-y-4"
                    style={{ borderRight: idx < 3 ? '1px solid var(--color-hairline)' : 'none', borderRadius: 0 }}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="w-11 h-11 flex items-center justify-center"
                        style={{ background: 'rgba(184, 151, 104, 0.1)', border: '1px solid rgba(184, 151, 104, 0.5)', color: '#B89768', borderRadius: 0 }}
                      >
                        {item.icon}
                      </div>
                      <span className="font-serif" style={{ fontSize: '28px', fontWeight: 500, color: 'var(--color-neutral-2)' }}>
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-serif" style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-ink)' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <ScrollReveal animation="fade-up">
            <ServicesSection />
          </ScrollReveal>

          {/* Pricing Packages Section */}
          <ScrollReveal animation="fade-up">
            <PackagesSection />
          </ScrollReveal>

          {/* Why Choose Us */}
          <ScrollReveal animation="fade-up">
            <WhyChooseUs />
          </ScrollReveal>

          {/* Testimonials */}
          <ScrollReveal animation="fade-up">
            <TestimonialsSection />
          </ScrollReveal>
        </main>

        <Footer />
      </div>
    );
}

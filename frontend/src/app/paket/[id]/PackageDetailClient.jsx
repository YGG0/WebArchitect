'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/common/ScrollReveal';
import { getWhatsAppUrl, PACKAGES_DATA } from '@/data/mockData';
import {
    ArrowLeft,
    Check,
    MessageCircle,
    ShieldCheck,
    FileCheck2,
    Users,
    ArrowRight,
    Clock,
    Compass,
    Award,
    RefreshCw,
    ChevronDown,
    ChevronUp,
    Sparkles,
} from 'lucide-react';

const PACKAGE_GUARANTEES = [
    {
        icon: <RefreshCw className="w-5 h-5" />,
        title: 'Revisi Terarah & Fleksibel',
        desc: 'Setiap tahapan denah dan 3D fasad dilengkapi sesi asistensi dan revisi hingga proporsi ruang sesuai ekspektasi Anda.',
    },
    {
        icon: <ShieldCheck className="w-5 h-5" />,
        title: 'Memenuhi Standar PBG / IMB',
        desc: 'Dokumen gambar kerja disusun mengikuti regulasi tata bangunan dan teknis struktur yang berlaku di Indonesia.',
    },
    {
        icon: <Clock className="w-5 h-5" />,
        title: 'Timeline Pengerjaan Jelas',
        desc: 'Estimasi durasi tiap fase desain terukur sejak awal, lengkap dengan laporan progres berkala bersama arsitek.',
    },
    {
        icon: <Award className="w-5 h-5" />,
        title: 'Pendampingan Arsitek Senior',
        desc: 'Ditangani langsung oleh tim arsitek berlisensi IAI untuk memastikan keseimbangan estetika, fungsi, dan biaya bangun.',
    },
];

const PACKAGE_FAQS = [
    {
        q: 'Berapa lama estimasi waktu pengerjaan untuk paket ini?',
        a: 'Rata-rata pengerjaan berlangsung antara 3 hingga 8 minggu tergantung luas bangunan, tingkat kompleksitas desain, serta kecepatan umpan balik saat sesi asistensi denah dan 3D.',
    },
    {
        q: 'Apakah saya bisa melakukan revisi jika denah atau tampilan fasad belum cocok?',
        a: 'Tentu. Kami menyediakan sesi diskusi dan revisi pada tahap konsep denah 2D maupun tahap visualisasi 3D sebelum masuk ke tahap gambar kerja teknis.',
    },
    {
        q: 'Bagaimana sistem pembayaran jasa desain di SPRIO Architect?',
        a: 'Pembayaran dilakukan secara bertahap (termin) sesuai progres pengerjaan — dimulai dari DP awal setelah konsultasi, termin tahap 3D, hingga pelunasan sebelum serah terima dokumen final.',
    },
    {
        q: 'Apakah dokumen yang diterima sudah bisa langsung digunakan oleh kontraktor?',
        a: 'Ya. Untuk paket yang mencakup gambar kerja arsitektur, struktur, dan MEP, seluruh berkas siap dijadikan acuan lelang maupun pelaksanaan pembangunan di lapangan.',
    },
];

export default function PackageDetailClient({ pkg }) {
    const otherPackages = PACKAGES_DATA.filter((p) => p.id !== pkg.id);
    const [openFaq, setOpenFaq] = useState(0);

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />

        <main className="flex-1">
          {/* Navigation Breadcrumb Bar */}
          <section style={{ background: 'var(--color-primary)' }} className="text-white pt-24 pb-5">
            <div className="max-w-7xl mx-auto px-4 sm:px-12 flex items-center justify-between">
              <Link
                href="/paket"
                className="inline-flex items-center gap-2 text-white/75 hover:text-white transition"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Daftar Paket
              </Link>

              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.6)',
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                }}
              >
                Paket Desain • SPRIO Architect
              </span>
            </div>
          </section>

          {/* Hero Section of Package */}
          <section className="relative bg-white py-16 lg:py-20" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Column: Title, Target User & Overview */}
                <div className="lg:col-span-7 space-y-8">
                  <ScrollReveal animation="fade-up">
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '12px',
                        fontWeight: 500,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: 'var(--color-primary)',
                        display: 'block',
                        marginBottom: '12px',
                      }}
                    >
                      Rincian Layanan Arsitektur
                    </span>

                    {pkg.badge && (
                      <span
                        className="inline-block text-white font-semibold uppercase px-3.5 py-1 mb-4"
                        style={{
                          background: 'var(--color-accent-2)',
                          borderRadius: 0,
                          letterSpacing: '1.3px',
                          fontSize: '11px',
                        }}
                      >
                        {pkg.badge}
                      </span>
                    )}

                    <h1
                      className="font-serif"
                      style={{
                        fontSize: 'clamp(38px, 5vw, 65px)',
                        fontWeight: 500,
                        lineHeight: 0.95,
                        letterSpacing: '-0.65px',
                        color: 'var(--color-ink)',
                      }}
                    >
                      Paket {pkg.name}
                    </h1>

                    <div className="mt-5" style={{ width: '48px', height: '1px', background: 'var(--color-primary)' }} />

                    <p
                      className="mt-6"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        fontWeight: 300,
                        lineHeight: 1.6,
                        color: 'var(--color-body)',
                      }}
                    >
                      {pkg.tagline}
                    </p>
                  </ScrollReveal>

                  <ScrollReveal animation="fade-up" delay={120}>
                    <div
                      className="p-7 space-y-3"
                      style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-hairline)',
                        borderRadius: 0,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '12px',
                          fontWeight: 600,
                          letterSpacing: '1.2px',
                          textTransform: 'uppercase',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <Users className="w-4 h-4" /> Profil Pengguna Paket Ini
                      </h3>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '15px',
                          lineHeight: 1.65,
                          color: 'var(--color-body)',
                        }}
                      >
                        {pkg.targetUser}
                      </p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal animation="fade-up" delay={200}>
                    <div className="space-y-4">
                      <h3
                        className="font-serif"
                        style={{
                          fontSize: '24px',
                          fontWeight: 500,
                          color: 'var(--color-ink)',
                          paddingLeft: '14px',
                          borderLeft: '2px solid var(--color-primary)',
                        }}
                      >
                        Penjelasan &amp; Gambaran Paket
                      </h3>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                          lineHeight: 1.7,
                          color: 'var(--color-body)',
                        }}
                      >
                        {pkg.description}
                      </p>
                    </div>
                  </ScrollReveal>

                  {/* Full Coverage List */}
                  <ScrollReveal animation="fade-up" delay={250}>
                    <div className="pt-4 space-y-4">
                      <h3
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '12px',
                          fontWeight: 600,
                          letterSpacing: '1.2px',
                          textTransform: 'uppercase',
                          color: 'var(--color-ink)',
                        }}
                      >
                        Seluruh Cakupan Layanan Dalam Paket {pkg.name}:
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {pkg.coverage.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 p-3"
                            style={{
                              background: '#FAFAFA',
                              border: '1px solid var(--color-hairline)',
                              fontSize: '13px',
                              color: 'var(--color-body)',
                            }}
                          >
                            <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-primary)' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                {/* Right Column: Pricing & Quick WhatsApp Booking Box */}
                <div className="lg:col-span-5">
                  <ScrollReveal animation="fade-left" delay={150}>
                    <div
                      className="sticky top-28 text-white p-8 sm:p-10 space-y-6"
                      style={{ background: 'var(--color-primary)', borderRadius: 0 }}
                    >
                      <div>
                        <span
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '11px',
                            fontWeight: 500,
                            letterSpacing: '1.3px',
                            textTransform: 'uppercase',
                            color: 'rgba(255,255,255,0.65)',
                            display: 'block',
                            marginBottom: '8px',
                          }}
                        >
                          Estimasi Biaya Jasa Desain
                        </span>
                        <div
                          className="font-serif text-white"
                          style={{ fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 500, lineHeight: 1.05 }}
                        >
                          {pkg.priceLabel}
                        </div>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
                          Biaya transparan tanpa biaya tersembunyi
                        </p>
                      </div>

                      <div className="space-y-3 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}>
                        <span
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '11px',
                            fontWeight: 500,
                            letterSpacing: '1.2px',
                            textTransform: 'uppercase',
                            color: 'rgba(255,255,255,0.7)',
                            display: 'block',
                          }}
                        >
                          Ringkasan Output Utama:
                        </span>
                        {pkg.coverage.slice(0, 5).map((cov, idx) => (
                          <div key={idx} className="flex items-start gap-2.5" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)' }}>
                            <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-accent-2)' }} />
                            <span>{cov}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-5 space-y-3" style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}>
                        <a
                          href={getWhatsAppUrl(pkg.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-privalia-filled w-full inline-flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Pesan &amp; Konsultasi Paket via WA
                        </a>
                        <Link
                          href="/kontak"
                          className="btn-privalia-ghost w-full inline-flex items-center justify-center gap-2"
                        >
                          Jadwalkan Pertemuan Studio
                        </Link>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.55)', textAlign: 'center', paddingTop: '4px' }}>
                          Format pesan otomatis tersusun saat aplikasi WhatsApp terbuka
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>

          {/* Keunggulan & Garansi Layanan Paket */}
          <section className="py-20" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-hairline)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: 'var(--color-primary)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  Standar Layanan SPRIO
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: 'clamp(28px, 3.5vw, 38px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                >
                  Jaminan Kualitas di Setiap Tahapan
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0" style={{ border: '1px solid var(--color-hairline)', background: '#FFFFFF' }}>
                {PACKAGE_GUARANTEES.map((g, idx) => (
                  <div
                    key={idx}
                    className="p-8 space-y-4"
                    style={{ borderRight: idx < 3 ? '1px solid var(--color-hairline)' : 'none', borderRadius: 0 }}
                  >
                    <div
                      className="w-11 h-11 flex items-center justify-center text-white"
                      style={{ background: 'var(--color-primary)', borderRadius: 0 }}
                    >
                      {g.icon}
                    </div>
                    <h3 className="font-serif" style={{ fontSize: '20px', fontWeight: 500, lineHeight: 1.3, color: 'var(--color-ink)' }}>
                      {g.title}
                    </h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                      {g.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Deliverables: Apa Saja Jasa & Berkas Yang Didapatkan */}
          {pkg.deliverables && (
            <section className="py-24 bg-white" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
              <div className="max-w-7xl mx-auto px-4 sm:px-12">
                <ScrollReveal animation="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '12px',
                        fontWeight: 500,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: 'var(--color-primary)',
                        display: 'block',
                        marginBottom: '10px',
                      }}
                    >
                      Dokumentasi Teknis
                    </span>
                    <h2
                      className="font-serif"
                      style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                    >
                      Rincian Jasa &amp; Berkas Yang Anda Dapatkan
                    </h2>
                    <div className="mx-auto mt-4 mb-5" style={{ width: '48px', height: '1px', background: 'var(--color-primary)' }} />
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                      Dengan memesan Paket {pkg.name}, berikut adalah rincian lengkap dokumen teknis dan output kerja nyata dari arsitek kami:
                    </p>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pkg.deliverables.map((deliv, idx) => (
                    <ScrollReveal key={idx} animation="fade-up" delay={idx * 100}>
                      <div
                        className="p-8 h-full flex flex-col justify-between"
                        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-hairline)', borderRadius: 0 }}
                      >
                        <div>
                          <div
                            className="w-11 h-11 text-white flex items-center justify-center mb-6"
                            style={{ background: 'var(--color-primary)', borderRadius: 0 }}
                          >
                            <FileCheck2 className="w-5 h-5" />
                          </div>
                          <h3
                            className="font-serif mb-4 pb-3"
                            style={{
                              fontSize: '22px',
                              fontWeight: 500,
                              color: 'var(--color-ink)',
                              borderBottom: '1px solid var(--color-neutral-1)',
                            }}
                          >
                            {deliv.category}
                          </h3>
                          <ul className="space-y-3">
                            {deliv.items.map((item, iIdx) => (
                              <li
                                key={iIdx}
                                className="flex items-start gap-2.5"
                                style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.55, color: 'var(--color-body)' }}
                              >
                                <Check className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--color-primary)' }} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tahapan Kerja / Workflow */}
          {pkg.processSteps && (
            <section className="py-24" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-hairline)' }}>
              <div className="max-w-7xl mx-auto px-4 sm:px-12">
                <ScrollReveal animation="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '12px',
                        fontWeight: 500,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: 'var(--color-primary)',
                        display: 'block',
                        marginBottom: '10px',
                      }}
                    >
                      Metodologi Kerja
                    </span>
                    <h2
                      className="font-serif"
                      style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                    >
                      Tahapan Alur Kerja Paket {pkg.name}
                    </h2>
                    <div className="mx-auto mt-4 mb-5" style={{ width: '48px', height: '1px', background: 'var(--color-primary)' }} />
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                      Proses terstruktur yang kami jalankan bersama Anda hingga seluruh dokumen gambar kerja selesai sempurna.
                    </p>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                  {pkg.processSteps.map((step, sIdx) => (
                    <ScrollReveal key={sIdx} animation="fade-up" delay={sIdx * 80}>
                      <div
                        className="bg-white p-7 relative h-full flex flex-col justify-between"
                        style={{ border: '1px solid var(--color-hairline)', borderRadius: 0 }}
                      >
                        <div>
                          <div className="font-serif mb-3" style={{ fontSize: '36px', fontWeight: 500, lineHeight: 1, color: 'var(--color-primary)' }}>
                            0{sIdx + 1}
                          </div>
                          <h4
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '12px',
                              fontWeight: 600,
                              letterSpacing: '1.2px',
                              textTransform: 'uppercase',
                              color: 'var(--color-ink)',
                              marginBottom: '10px',
                            }}
                          >
                            Tahap {sIdx + 1}
                          </h4>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                            {step}
                          </p>
                        </div>
                        <div className="mt-6" style={{ width: '28px', height: '1px', background: 'var(--color-neutral-1)' }} />
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Format Serah Terima Dokumen (Deliverables Media) */}
          {pkg.sampleIncludes && (
            <section className="py-20 text-white" style={{ background: 'var(--color-primary)' }}>
              <div className="max-w-5xl mx-auto px-4 sm:px-12 text-center space-y-6">
                <ScrollReveal animation="fade-up">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.65)',
                      display: 'block',
                      marginBottom: '10px',
                    }}
                  >
                    Serah Terima Akhir
                  </span>
                  <h3 className="font-serif text-white" style={{ fontSize: 'clamp(28px, 3.5vw, 38px)', fontWeight: 500, lineHeight: 1.15 }}>
                    Format Penyerahan Dokumen Kepada Anda
                  </h3>
                  <div className="mx-auto mt-4 mb-8" style={{ width: '48px', height: '1px', background: 'var(--color-accent-2)' }} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
                    {pkg.sampleIncludes.map((inc, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-5"
                        style={{ background: 'rgba(0,0,0,0.22)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 0 }}
                      >
                        <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: 'var(--color-accent-2)' }} />
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}>{inc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8">
                    <a
                      href={getWhatsAppUrl(pkg.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-privalia-filled inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Mulai Konsultasi Paket {pkg.name} via WA
                    </a>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          )}

          {/* FAQ Seputar Paket */}
          <section className="py-24 bg-white" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-12">
              <div className="text-center mb-14">
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: 'var(--color-primary)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  Informasi Tambahan
                </span>
                <h2 className="font-serif" style={{ fontSize: 'clamp(28px, 3.5vw, 36px)', fontWeight: 500, color: 'var(--color-ink)' }}>
                  Pertanyaan Seputar Paket {pkg.name}
                </h2>
              </div>

              <div style={{ borderTop: '1px solid var(--color-hairline)' }}>
                {PACKAGE_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} style={{ borderBottom: '1px solid var(--color-hairline)' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                      >
                        <span className="font-serif" style={{ fontSize: '20px', fontWeight: 500, color: 'var(--color-ink)' }}>
                          {faq.q}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--color-muted)' }} />
                        )}
                      </button>
                      {isOpen && (
                        <div className="pb-6 pr-8">
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.7, color: 'var(--color-body)' }}>
                            {faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Pilihan Paket Lainnya */}
          <section className="py-24" style={{ background: 'var(--color-surface)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12">
              <div className="text-center mb-14">
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: 'var(--color-primary)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  Eksplorasi Alternatif
                </span>
                <h3 className="font-serif" style={{ fontSize: 'clamp(28px, 3.5vw, 36px)', fontWeight: 500, color: 'var(--color-ink)' }}>
                  Lihat Pilihan Paket Lainnya
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--color-muted)', marginTop: '6px' }}>
                  Bandingkan dengan paket lain sesuai cakupan kebutuhan proyek Anda
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherPackages.slice(0, 3).map((other) => (
                  <div
                    key={other.id}
                    className="bg-white p-8 flex flex-col justify-between transition-colors"
                    style={{ border: '1px solid var(--color-hairline)', borderRadius: 0 }}
                  >
                    <div>
                      <h4 className="font-serif" style={{ fontSize: '24px', fontWeight: 500, color: 'var(--color-ink)' }}>
                        Paket {other.name}
                      </h4>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--color-muted)', marginTop: '6px', marginBottom: '16px' }}>
                        {other.tagline}
                      </p>
                      <div className="font-serif mb-6" style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-primary)' }}>
                        {other.priceLabel}
                      </div>
                    </div>
                    <Link
                      href={`/paket/${other.id}`}
                      className="btn-privalia-outline w-full inline-flex items-center justify-between"
                    >
                      <span>Lihat Rincian Jasa Paket</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
}

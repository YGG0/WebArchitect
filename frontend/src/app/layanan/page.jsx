'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/common/ScrollReveal';
import { SERVICES_DATA, getWhatsAppUrl } from '@/data/mockData';
import {
    Building2,
    LayoutGrid,
    Eye,
    Compass,
    Trees,
    FileCheck2,
    Check,
    MessageCircle,
    ArrowRight,
    FileSpreadsheet,
    HardHat,
    Landmark,
    Layers,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import { useSiteSettings } from '@/lib/useSiteSettings';

const iconMap = {
    Building2: <Building2 className="w-7 h-7" />,
    LayoutGrid: <LayoutGrid className="w-7 h-7" />,
    Eye: <Eye className="w-7 h-7" />,
    Compass: <Compass className="w-7 h-7" />,
    Trees: <Trees className="w-7 h-7" />,
    FileCheck2: <FileCheck2 className="w-7 h-7" />,
};

const SPECIALIST_SERVICES = [
    {
        icon: <Layers className="w-5 h-5" />,
        title: 'Analisis Struktur & MEP',
        desc: 'Perhitungan struktur beton bertulang/baja serta sistem kelistrikan, air bersih, sanitasi, dan tata udara (AC).',
    },
    {
        icon: <Landmark className="w-5 h-5" />,
        title: 'Berkas Izin PBG / IMB',
        desc: 'Penyiapan gambar teknis arsitektur dan struktur sesuai regulasi tata ruang kota untuk pengajuan izin resmi.',
    },
    {
        icon: <FileSpreadsheet className="w-5 h-5" />,
        title: 'Penyusunan RAB & BoQ',
        desc: 'Rincian volume pekerjaan dan estimasi anggaran pembangunan yang transparan sebagai acuan kontrak tender.',
    },
    {
        icon: <HardHat className="w-5 h-5" />,
        title: 'Asistensi Kontraktor',
        desc: 'Koordinasi teknis dan penjelasan detail gambar kerja bersama tim pelaksana lapangan selama proses bangun.',
    },
];

const SERVICE_PROCESS = [
    {
        num: '01',
        title: 'Brief & Survey Lahan',
        desc: 'Diskusi kebutuhan ruang, preferensi gaya arsitektur, serta pengukuran kondisi tapak dan orientasi matahari.',
    },
    {
        num: '02',
        title: 'Konsep Denah 2D',
        desc: 'Penyusunan tata letak ruang yang ergonomis, sehat, dan efisien sebelum masuk ke tahap visualisasi fasad.',
    },
    {
        num: '03',
        title: 'Pemodelan 3D & Render',
        desc: 'Eksplorasi bentuk bangunan, material, dan pencahayaan dalam tampilan 3D realistis untuk persetujuan final.',
    },
    {
        num: '04',
        title: 'Gambar Kerja & Serah Terima',
        desc: 'Produksi dokumen teknis lengkap Arsitektur, Struktur, MEP, dan RAB dalam format digital maupun cetak.',
    },
];

const SERVICE_FAQS = [
    {
        q: 'Apakah saya bisa memesan jasa desain arsitektur tanpa jasa kontraktor?',
        a: 'Ya, bisa. Sebagian besar klien kami menggunakan jasa desain arsitektur dan gambar kerja lengkap dari SPRIO, lalu mengeksekusi pembangunan menggunakan kontraktor pilihan mereka sendiri.',
    },
    {
        q: 'Apakah SPRIO melayani klien di luar kota atau luar pulau?',
        a: 'Tentu. Kami melayani proyek di seluruh Indonesia secara online melalui rapat video (Zoom/Google Meet) dan koordinasi rutin via grup WhatsApp, maupun kunjungan survey langsung sesuai kesepakatan.',
    },
    {
        q: 'Berapa biaya jasa desain dan bagaimana cara menghitungnya?',
        a: 'Biaya jasa desain disesuaikan dengan paket yang dipilih dan estimasi luas bangunan. Anda dapat melihat kisaran harga transparan di halaman Paket Desain atau langsung berkonsultasi gratis via WhatsApp.',
    },
    {
        q: 'Apakah layanan desain interior bisa dipesan terpisah untuk rumah yang sudah jadi?',
        a: 'Bisa. Layanan Desain Interior & Fit-Out kami tersedia secara terpisah untuk hunian baru, apartemen, kantor, maupun renovasi interior ruangan tertentu.',
    },
];

export default function ServicesPage() {
    const settings = useSiteSettings();
    const [openFaq, setOpenFaq] = useState(0);

    return (
      <div className="min-h-screen flex flex-col bg-[#1e1e1e] text-[#f5f5f5]">
        <Navbar />

        <main className="flex-1">
          {/* Full-width Hero Banner with Image */}
          <section className="relative w-full h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-black text-white pt-24 pb-12">
            <div className="absolute inset-0 z-0">
              <img
                src={settings.layananBannerImage}
                alt="Layanan Arsitektur & Desain"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.45) 100%)',
                }}
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 text-center">
              <span
                style={{
                  display: 'block',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.65)',
                  marginBottom: '16px',
                }}
              >
                SERIUS DESIGN • Studio Arsitektur &amp; Interior
              </span>
              <h1
                className="font-serif text-white mb-5"
                style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, lineHeight: 0.95, letterSpacing: '-0.65px' }}
              >
                {settings.layananTitle}
              </h1>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  fontWeight: 300,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.8)',
                  maxWidth: '580px',
                  margin: '0 auto',
                }}
              >
                {settings.layananDesc}
              </p>
            </div>
          </section>

          {/* Quick Service Index Bar */}
          <section style={{ background: 'var(--color-primary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-12 py-6">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {SERVICES_DATA.map((srv, idx) => (
                  <a
                    key={srv.id}
                    href={`#${srv.slug}`}
                    className="text-white/75 hover:text-white transition-colors"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                    }}
                  >
                    0{idx + 1}. {srv.title}
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Services Listing */}
          <section className="py-24 bg-[#1e1e1e]">
            <div className="max-w-7xl mx-auto px-4 sm:px-12 space-y-24">
              {SERVICES_DATA.map((srv, idx) => (
                <ScrollReveal key={srv.id} animation="fade-up">
                  <div
                    id={srv.slug}
                    className={`scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                  >
                    {/* Image */}
                    <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="relative aspect-[16/10] overflow-hidden group" style={{ borderRadius: 0, border: '1px solid var(--color-hairline)' }}>
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.08)' }} />
                        <div
                          className="absolute top-4 left-4 text-white px-3 py-1"
                          style={{
                            background: 'var(--color-primary)',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '1.2px',
                          }}
                        >
                          LAYANAN 0{idx + 1}
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div
                        className="w-14 h-14 flex items-center justify-center"
                        style={{ background: 'rgba(184, 151, 104, 0.1)', border: '1px solid rgba(184, 151, 104, 0.5)', color: '#B89768', borderRadius: 0 }}
                      >
                        {iconMap[srv.iconName] || <Building2 className="w-7 h-7" />}
                      </div>

                      <div>
                        <h2
                          className="font-serif text-[var(--color-ink)]"
                          style={{ fontSize: 'clamp(28px, 3vw, 38px)', fontWeight: 500, lineHeight: 1.15 }}
                        >
                          {srv.title}
                        </h2>
                        <div className="mt-3" style={{ width: '48px', height: '1px', background: 'var(--color-primary)' }} />
                      </div>

                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                          lineHeight: 1.65,
                          color: 'var(--color-body)',
                        }}
                      >
                        {srv.description}
                      </p>

                      <div className="space-y-3 pt-2">
                        <h4
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '12px',
                            fontWeight: 500,
                            letterSpacing: '1.2px',
                            textTransform: 'uppercase',
                            color: 'var(--color-ink)',
                          }}
                        >
                          Cakupan Pekerjaan yang Anda Dapatkan:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {srv.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2" style={{ fontSize: '13px', color: 'var(--color-body)' }}>
                              <Check style={{ color: '#B89768', flexShrink: 0, marginTop: '2px' }} strokeWidth={2.3} className="w-5 h-5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex flex-wrap gap-4">
                        <a
                          href={getWhatsAppUrl(`Halo SPRIO Architect, saya tertarik dengan layanan ${srv.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-privalia-filled inline-flex items-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Konsultasikan Layanan Ini
                        </a>
                        <Link href="/paket" className="btn-privalia-outline inline-flex items-center gap-2">
                          Cek Paket Harga
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* Specialist & Technical Support Services */}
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
                  Dukungan Teknis Terpadu
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                >
                  Layanan Pendukung &amp; Spesialis
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0" style={{ border: '1px solid var(--color-hairline)', background: '#1e1e1e' }}>
                {SPECIALIST_SERVICES.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-8 space-y-4"
                    style={{ borderRight: idx < 3 ? '1px solid var(--color-hairline)' : 'none', borderRadius: 0 }}
                  >
                    <div
                      className="w-11 h-11 flex items-center justify-center"
                      style={{ background: 'rgba(184, 151, 104, 0.1)', border: '1px solid rgba(184, 151, 104, 0.5)', color: '#B89768', borderRadius: 0 }}
                    >
                      {item.icon}
                    </div>
                    <h3 className="font-serif" style={{ fontSize: '20px', fontWeight: 500, color: 'var(--color-ink)' }}>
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

          {/* Service Workflow */}
          <section className="py-24 bg-[#1e1e1e]" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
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
                  Proses Kerja Kami
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--color-ink)' }}
                >
                  Bagaimana Kami Bekerja Bersama Anda
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICE_PROCESS.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-7 space-y-4"
                    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-hairline)', borderRadius: 0 }}
                  >
                    <span className="font-serif block" style={{ fontSize: '36px', fontWeight: 500, lineHeight: 1, color: '#B89768' }}>
                      {step.num}
                    </span>
                    <h3 className="font-serif" style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-ink)' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.6, color: 'var(--color-body)' }}>
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-24 bg-[#1e1e1e]">
            <div className="max-w-4xl mx-auto px-4 sm:px-12">
              <div className="text-center mb-14">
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
                  Tanya Jawab
                </span>
                <h2 className="font-serif" style={{ fontSize: 'clamp(28px, 3.5vw, 36px)', fontWeight: 500, color: 'var(--color-ink)' }}>
                  Pertanyaan Umum Seputar Layanan
                </h2>
              </div>

              <div style={{ borderTop: '1px solid var(--color-hairline)' }}>
                {SERVICE_FAQS.map((faq, idx) => {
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
                          <ChevronUp className="w-4 h-4 shrink-0" style={{ color: '#B89768' }} />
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

          {/* Bottom CTA */}
          <section className="py-24 text-white" style={{ background: 'var(--color-primary)' }}>
            <div className="max-w-3xl mx-auto px-4 sm:px-12 text-center space-y-6">
              <h2 className="font-serif text-white" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 500, lineHeight: 1.1 }}>
                Diskusikan Kebutuhan Proyek Anda
              </h2>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 300, lineHeight: 1.6, color: 'rgba(255,255,255,0.78)' }}>
                Belum yakin layanan mana yang paling sesuai? Ceritakan luas lahan dan rencana bangunan Anda, tim arsitek kami siap memberikan rekomendasi terbaik.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <a
                  href={getWhatsAppUrl('Halo SPRIO Architect, saya ingin berkonsultasi mengenai layanan desain arsitektur.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-privalia-filled inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Konsultasi via WhatsApp
                </a>
                <Link href="/paket" className="btn-privalia-ghost inline-flex items-center gap-2">
                  Lihat Daftar Paket <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
}

'use client';
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { Award, Compass, Target, ShieldCheck, Users, Clock, Star, Building2, CheckCircle2, MessageCircle } from 'lucide-react';
import { useSiteSettings } from '@/lib/useSiteSettings';
import { getWhatsAppUrl } from '@/data/mockData';

const STATS = [
  { number: '15+', label: 'Tahun Pengalaman', desc: 'Berdiri sejak 2009' },
  { number: '500+', label: 'Proyek Selesai', desc: 'Di seluruh Indonesia' },
  { number: '98%', label: 'Kepuasan Klien', desc: 'Berdasarkan survei internal' },
  { number: '12', label: 'Arsitek Bersertifikat', desc: 'Lisensi IAI & IAP' },
];

const VALUES = [
  {
    icon: <Star className="w-5 h-5" />,
    title: 'Estetika Tanpa Kompromi',
    desc: 'Setiap garis desain lahir dari dialog mendalam antara arsitek dan klien — bukan dari template.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Presisi Teknis',
    desc: 'Gambar kerja dan RAB kami memenuhi standar PBG/IMB dan siap langsung digunakan oleh kontraktor.',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Kolaborasi Transparan',
    desc: 'Klien dilibatkan di setiap tahap — dari konsep awal hingga serah terima dokumen akhir.',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'Tepat Waktu',
    desc: 'Jadwal pengerjaan terstruktur dengan milestone yang jelas dan dapat dipantau secara real-time.',
  },
];

const TIMELINE = [
  { year: '2009', title: 'Pendirian Studio', desc: 'SPRIO lahir di Yogyakarta sebagai studio arsitektur boutique dengan 3 arsitek pendiri.' },
  { year: '2013', title: 'Ekspansi Nasional', desc: 'Membuka kantor representasi di Jakarta dan Bali untuk melayani klien dari Sabang hingga Merauke.' },
  { year: '2017', title: 'Adopsi Teknologi BIM', desc: 'Mengintegrasikan Building Information Modeling (BIM) dan rendering 3D sinematik 4K ke dalam pipeline desain.' },
  { year: '2021', title: 'Penghargaan IAI', desc: 'Meraih penghargaan Desain Hunian Tropis Terbaik dari Ikatan Arsitek Indonesia.' },
  { year: '2024', title: '500+ Proyek', desc: 'Melewati tonggak 500 proyek selesai dengan tingkat kepuasan klien di atas 98%.' },
];
export default function AboutPage() {
    const settings = useSiteSettings();
    return (<div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO BANNER */}
        <section className="relative w-full h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-black text-white pt-24 pb-12">
          <div className="absolute inset-0 z-0">
            <img src={settings.tentangBannerImage} alt="Studio Arsitek SPRIO" className="w-full h-full object-cover object-center"/>
            <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.45) 100%)'}}/>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 text-center">
            <span style={{display:'block', fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'rgba(255,255,255,0.65)', marginBottom:'16px'}}>
              SPRIO Architect &amp; Interior
            </span>
            <h1 className="font-serif text-white mb-4" style={{fontSize:'clamp(40px, 6vw, 80px)', fontWeight:500, lineHeight:0.95, letterSpacing:'-0.65px'}}>
              {settings.tentangTitle}
            </h1>
            <p style={{fontFamily:'Inter,sans-serif', fontSize:'16px', fontWeight:300, lineHeight:1.6, color:'rgba(255,255,255,0.8)', maxWidth:'560px', margin:'0 auto'}}>
              {settings.tentangDesc}
            </p>
          </div>
        </section>

        {/* STATS BAR */}
        <section style={{background:'var(--color-primary)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <div key={i} className="py-10 px-6 text-center" style={{borderRight: i < 3 ? '1px solid rgba(255,255,255,0.15)' : 'none'}}>
                  <div className="font-serif text-white mb-1" style={{fontSize:'40px', fontWeight:500, lineHeight:1}}>
                    {s.number}
                  </div>
                  <div style={{fontFamily:'Inter,sans-serif', fontSize:'13px', fontWeight:600, letterSpacing:'0.52px', textTransform:'uppercase', color:'rgba(255,255,255,0.75)', marginBottom:'4px'}}>
                    {s.label}
                  </div>
                  <div style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:400, color:'rgba(255,255,255,0.5)'}}>
                    {s.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERITA PERUSAHAAN */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'var(--color-primary)', display:'block', marginBottom:'12px'}}>
                    Tentang Studio
                  </span>
                  <h2 className="font-serif" style={{fontSize:'clamp(32px, 4vw, 44px)', fontWeight:500, lineHeight:1.1, letterSpacing:'-0.5px', color:'var(--color-ink)'}}>
                    {settings.tentangHeadline}
                  </h2>
                  <div className="mt-5" style={{width:'48px', height:'1px', background:'var(--color-primary)'}}/>
                </div>

                <p style={{fontFamily:'Inter,sans-serif', fontSize:'16px', fontWeight:400, lineHeight:1.6, color:'var(--color-body)'}}>
                  {settings.tentangBody1}
                </p>
                <p style={{fontFamily:'Inter,sans-serif', fontSize:'16px', fontWeight:400, lineHeight:1.6, color:'var(--color-body)'}}>
                  {settings.tentangBody2}
                </p>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {[{icon:<ShieldCheck className="w-4 h-4"/>, label:'Lisensi IAI Resmi'}, {icon:<Award className="w-4 h-4"/>, label:'Standar Mutu Desain'}, {icon:<Building2 className="w-4 h-4"/>, label:'500+ Proyek Selesai'}].map((b, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2" style={{border:'1px solid var(--color-hairline)', fontSize:'12px', fontWeight:600, letterSpacing:'0.5px', textTransform:'uppercase', color:'var(--color-ink)'}}>
                      <span style={{color:'var(--color-primary)'}}>{b.icon}</span>
                      {b.label}
                    </div>
                  ))}
                </div>

                <Link href="/kontak" className="btn-privalia-outline inline-flex">
                  Hubungi Tim Kami
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] overflow-hidden" style={{borderRadius:0, border:'1px solid var(--color-hairline)'}}>
                  <img src={settings.tentangSideImage} alt="Architecture Studio SPRIO" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NILAI-NILAI KAMI */}
        <section className="py-24" style={{background:'var(--color-surface)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="text-center mb-16">
              <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'var(--color-primary)', display:'block', marginBottom:'12px'}}>
                Prinsip Kerja
              </span>
              <h2 className="font-serif" style={{fontSize:'clamp(28px, 3.5vw, 40px)', fontWeight:500, lineHeight:1.15, color:'var(--color-ink)'}}>
                Nilai yang Menjadi Fondasi Setiap Karya
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0" style={{border:'1px solid var(--color-hairline)'}}>
              {VALUES.map((v, i) => (
                <div key={i} className="p-8 space-y-4 group hover:bg-white transition-colors duration-200" style={{borderRight: i < 3 ? '1px solid var(--color-hairline)' : 'none', borderRadius:0}}>
                  <div className="w-11 h-11 flex items-center justify-center text-white transition-colors" style={{background:'var(--color-primary)', borderRadius:0}}>
                    {v.icon}
                  </div>
                  <h3 className="font-serif" style={{fontSize:'20px', fontWeight:500, lineHeight:1.3, color:'var(--color-ink)'}}>
                    {v.title}
                  </h3>
                  <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', fontWeight:400, lineHeight:1.6, color:'var(--color-body)'}}>
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PERJALANAN / TIMELINE */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-12">
            <div className="text-center mb-16">
              <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'var(--color-primary)', display:'block', marginBottom:'12px'}}>
                Perjalanan Kami
              </span>
              <h2 className="font-serif" style={{fontSize:'clamp(28px, 3.5vw, 40px)', fontWeight:500, lineHeight:1.15, color:'var(--color-ink)'}}>
                Dari Yogyakarta ke Seluruh Nusantara
              </h2>
            </div>

            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-[20px] top-0 bottom-0 w-px lg:left-1/2" style={{background:'var(--color-hairline)'}}/>

              <div className="space-y-12">
                {TIMELINE.map((t, i) => (
                  <div key={i} className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    {/* dot */}
                    <div className="absolute left-[12px] lg:left-1/2 lg:-translate-x-1/2 w-4 h-4 mt-1 z-10" style={{background:'var(--color-primary)', borderRadius:0}}/>

                    {/* content */}
                    <div className={`pl-12 lg:pl-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                      <span className="font-serif text-2xl font-bold" style={{color:'var(--color-primary)'}}>{t.year}</span>
                      <h4 className="font-serif mt-1 mb-2" style={{fontSize:'18px', fontWeight:500, color:'var(--color-ink)'}}>{t.title}</h4>
                      <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.6, color:'var(--color-body)'}}>{t.desc}</p>
                    </div>
                    <div className="hidden lg:block lg:w-1/2"/>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VISI MISI */}
        <section className="py-24" style={{background:'var(--color-surface)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0" style={{border:'1px solid var(--color-hairline)'}}>
              <div className="p-10 space-y-5" style={{borderRight:'1px solid var(--color-hairline)'}}>
                <div className="w-12 h-12 flex items-center justify-center text-white" style={{background:'var(--color-primary)', borderRadius:0}}>
                  <Target className="w-6 h-6"/>
                </div>
                <h3 className="font-serif" style={{fontSize:'28px', fontWeight:500, color:'var(--color-ink)'}}>Visi Perusahaan</h3>
                <div style={{width:'40px', height:'1px', background:'var(--color-primary)'}}/>
                <p style={{fontFamily:'Inter,sans-serif', fontSize:'15px', fontWeight:400, lineHeight:1.7, color:'var(--color-body)'}}>
                  Menjadi biro konsultan arsitektur dan desain interior terkemuka di Asia Tenggara yang diakui atas inovasi keanggunan tropis kontemporer dan standar dokumen teknis yang presisi.
                </p>
              </div>

              <div className="p-10 space-y-5">
                <div className="w-12 h-12 flex items-center justify-center text-white" style={{background:'var(--color-primary)', borderRadius:0}}>
                  <Compass className="w-6 h-6"/>
                </div>
                <h3 className="font-serif" style={{fontSize:'28px', fontWeight:500, color:'var(--color-ink)'}}>Misi Kami</h3>
                <div style={{width:'40px', height:'1px', background:'var(--color-primary)'}}/>
                <ul className="space-y-3">
                  {[
                    'Menghadirkan solusi arsitektur kustom yang fungsional, tahan lama, dan berestetika tinggi.',
                    'Memberikan kepastian anggaran kepada klien melalui dokumen RAB dan gambar kerja yang komprehensif.',
                    'Memanfaatkan teknologi visualisasi 3D mutakhir untuk mempermudah pemahaman klien sebelum konstruksi.',
                    'Membangun hubungan jangka panjang dengan klien melalui layanan purna jual dan konsultasi berkelanjutan.',
                  ].map((m, i) => (
                    <li key={i} className="flex items-start gap-3" style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.6, color:'var(--color-body)'}}>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{color:'var(--color-primary)'}}/>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-24 text-white" style={{background:'var(--color-primary)'}}>
          <div className="max-w-3xl mx-auto px-4 sm:px-12 text-center space-y-6">
            <h2 className="font-serif text-white" style={{fontSize:'clamp(32px, 4vw, 48px)', fontWeight:500, lineHeight:1.1}}>
              Siap Wujudkan Rumah Impian Anda?
            </h2>
            <p style={{fontFamily:'Inter,sans-serif', fontSize:'16px', fontWeight:300, lineHeight:1.6, color:'rgba(255,255,255,0.75)'}}>
              Konsultasikan kebutuhan dan visi Anda dengan tim arsitek kami. Tanpa biaya awal, tanpa komitmen.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a href={getWhatsAppUrl('Halo SPRIO Architect, saya ingin konsultasi desain.')} target="_blank" rel="noopener noreferrer"
                className="btn-privalia-filled inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4"/>
                Konsultasi Gratis via WhatsApp
              </a>
              <Link href="/paket" className="btn-privalia-ghost inline-flex">
                Lihat Paket Desain
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>);
}

'use client';
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { Award, ShieldCheck, Building2, Check, MessageCircle, Eye, DraftingCompass } from 'lucide-react';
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
    code: 'S',
    title: 'Sincere & Serious (Kesungguhan & Integritas)',
    desc: 'Bekerja dengan dedikasi penuh, tanggung jawab tinggi, dan kejujuran dalam setiap spesifikasi serta estimasi proyek.',
  },
  {
    code: 'E',
    title: 'Elegant Simplicity (Kesederhanaan Berkelas)',
    desc: 'Menghindari kerumitan yang tidak perlu; membiarkan proporsi ruang, pencahayaan alami, dan detail material berbicara.',
  },
  {
    code: 'R',
    title: 'Refined Precision (Ketelitian Tinggi)',
    desc: 'Memastikan keselarasan penuh antara gambar kerja arsitektural (DED) dan eksekusi di lapangan hingga detail terkecil.',
  },
  {
    code: 'I',
    title: 'Integrated Harmony (Keselarasan Menyeluruh)',
    desc: 'Menciptakan kesinambungan antara fungsi bangunan, kenyamanan penghuni, dan estetika interior.',
  },
];

export default function AboutPage() {
    const settings = useSiteSettings();
    return (<div className="min-h-screen flex flex-col bg-[#1e1e1e] text-[#f5f5f5]">
      <Navbar />

      <main className="flex-1">
        {/* HERO BANNER */}
        <section className="relative w-full h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-black text-white pt-24 pb-12">
          <div className="absolute inset-0 z-0">
            <img src={settings.tentangBannerImage} alt="Studio Arsitek SPRIO" className="w-full h-full object-cover object-center"/>
            <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.45) 100%)'}}/>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 text-center">
            <span style={{display:'block', fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'rgba(255,255,255,0.85)', marginBottom:'16px'}}>
              SERIUS DESIGN • Studio Arsitektur &amp; Interior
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
        <section className="py-24 bg-[#1e1e1e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:500, letterSpacing:'1.2px', textTransform:'uppercase', color:'#B89768', display:'block', marginBottom:'12px'}}>
                    Tentang Studio
                  </span>
                  <h2 className="font-serif" style={{fontSize:'clamp(32px, 4vw, 44px)', fontWeight:500, lineHeight:1.1, letterSpacing:'-0.5px', color:'var(--color-ink)'}}>
                    {settings.tentangHeadline}
                  </h2>
                  <div className="mt-5" style={{width:'48px', height:'1px', background:'#B89768'}}/>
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
                      <span style={{color:'#B89768'}}>{b.icon}</span>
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
                  <img src={settings.tentangSideImage ? `${settings.tentangSideImage}?v=3` : '/studio-serius.jpg?v=3'} alt="Architecture Studio SERIUS DESIGN" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISI MISI & NILAI-NILAI KAMI */}
        <section className="py-24" style={{background:'var(--color-surface)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="text-center mb-12">
              <h2 className="font-serif" style={{fontSize:'clamp(28px, 3.5vw, 40px)', fontWeight:500, lineHeight:1.15, color:'var(--color-ink)'}}>
                Visi, Misi &amp; Nilai Utama Perusahaan
              </h2>
            </div>

            {/* VISI & MISI 2 Kolom */}
            <div className="overflow-hidden" style={{border:'1px solid var(--color-hairline)', borderRadius:'12px'}}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-10 space-y-5" style={{borderRight:'1px solid var(--color-hairline)'}}>
                  <div className="w-12 h-12 flex items-center justify-center" style={{background:'rgba(184, 151, 104, 0.1)', border:'1px solid rgba(184, 151, 104, 0.5)', color:'#B89768', borderRadius:0}}>
                    <Eye className="w-6 h-6" strokeWidth={1.5}/>
                  </div>
                  <h3 className="font-serif" style={{fontSize:'28px', fontWeight:500, color:'var(--color-ink)'}}>Visi Perusahaan</h3>
                  <div style={{width:'40px', height:'1px', background:'#B89768'}}/>
                  <p style={{fontFamily:'Inter,sans-serif', fontSize:'15px', fontWeight:400, lineHeight:1.7, color:'var(--color-body)'}}>
                    Menjadi studio arsitektur dan desain interior terkemuka yang menghadirkan karya hunian serta bangunan berkarakter elegan, fungsional, dan abadi (timeless) melalui ketelitian desain yang berintegritas.
                  </p>
                </div>

                <div className="p-10 space-y-5">
                  <div className="w-12 h-12 flex items-center justify-center" style={{background:'rgba(184, 151, 104, 0.1)', border:'1px solid rgba(184, 151, 104, 0.5)', color:'#B89768', borderRadius:0}}>
                    <DraftingCompass className="w-6 h-6" strokeWidth={1.5}/>
                  </div>
                  <h3 className="font-serif" style={{fontSize:'28px', fontWeight:500, color:'var(--color-ink)'}}>Misi Perusahaan</h3>
                  <div style={{width:'40px', height:'1px', background:'#B89768'}}/>
                  <ul className="space-y-3">
                    {[
                      'Merancang Ruang secara Holistik dan Terintegrasi: Menyatukan kekuatan struktur eksterior (bangunan dan rumah) dengan kehangatan serta estetika tata ruang interior dalam satu alur perencanaan yang harmonis.',
                      'Menjunjung Tinggi Presisi dan Keseriusan Teknis: Memberikan solusi desain yang matang, terukur, dan dapat diandalkan di setiap detail konstruksi, memastikan setiap rancangan tidak hanya indah secara visual, tetapi juga kokoh dan nyaman dihuni.',
                      'Menghadirkan Kemewahan yang Bersahaja (Understated Luxury): Mengutamakan kesederhanaan garis modern, pemilihan material berkualitas, dan pemanfaatan ruang secara optimal untuk menciptakan hunian yang relevan lintas waktu.',
                      'Membangun Kemitraan Profesional yang Transparan: Mendampingi setiap klien dari tahap konsep hingga realisasi pembangunan dengan komunikasi yang lugas, etika kerja tinggi, dan komitmen penuh terhadap kualitas hasil akhir.',
                    ].map((m, i) => (
                      <li key={i} className="flex items-start gap-3" style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.6, color:'var(--color-body)'}}>
                        <Check className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={2.3} style={{color:'#B89768'}}/>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* S.E.R.I. 4 Kolom (Terpisah dengan jarak sedang & judul di atasnya) */}
            <div className="mt-14">
              <div className="text-center mb-6">
                <span style={{fontFamily:'Inter,sans-serif', fontSize:'13px', fontWeight:600, letterSpacing:'1.4px', textTransform:'uppercase', color:'#B89768', display:'block'}}>
                  NILAI UTAMA (CORE VALUES — S.E.R.I.)
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden" style={{border:'1px solid var(--color-hairline)', borderRadius:'12px'}}>
                {VALUES.map((v, i) => (
                  <div key={i} className="p-8 space-y-4 group hover:bg-[#333333] transition-colors duration-200" style={{borderRight: i < 3 ? '1px solid var(--color-hairline)' : 'none'}}>
                    <div
                      className="font-serif leading-none select-none text-center"
                      style={{
                        color: '#B89768',
                        fontSize: '42px',
                        fontWeight: 600,
                      }}
                    >
                      {v.code}
                    </div>
                    <h3 className="font-serif text-center" style={{fontSize:'20px', fontWeight:500, lineHeight:1.3, color:'var(--color-ink)'}}>
                      {v.title}
                    </h3>
                    <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', fontWeight:400, lineHeight:1.6, color:'var(--color-body)'}}>
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-12 text-white" style={{background:'var(--color-primary)'}}>
          <div className="max-w-3xl mx-auto px-4 sm:px-12 text-center space-y-4">
            <h2 className="font-serif text-white" style={{fontSize:'clamp(24px, 3vw, 32px)', fontWeight:500, lineHeight:1.15}}>
              Siap Wujudkan Rumah Impian Anda?
            </h2>
            <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', fontWeight:300, lineHeight:1.6, color:'rgba(255,255,255,0.8)'}}>
              Konsultasikan kebutuhan dan visi Anda dengan tim arsitek kami. Tanpa biaya awal, tanpa komitmen.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a href={getWhatsAppUrl('Halo SERIUS DESIGN, saya ingin konsultasi desain.')} target="_blank" rel="noopener noreferrer"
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

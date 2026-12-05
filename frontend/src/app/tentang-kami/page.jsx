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

const TIMELINE = [
  { year: 'Konsep', title: 'Analisis & Latar Belakang', desc: 'Memahami karakter pemilik, kebutuhan ruang, dan potensi lahan secara menyeluruh sebelum merancang.' },
  { year: 'Struktur', title: 'Perencanaan Arsitektural Presisi', desc: 'Menggabungkan ketegasan struktur bangunan dan proporsi fasad yang elegan serta kokoh.' },
  { year: 'Interior', title: 'Kehangatan Tata Ruang', desc: 'Menyelaraskan estetika ruang dalam, pencahayaan alami, dan pemilihan material berkualitas.' },
  { year: 'DED & RAB', title: 'Gambar Kerja & Estimasi Matang', desc: 'Menyusun dokumen teknis lengkap dan anggaran terukur agar siap dieksekusi di lapangan.' },
  { year: 'Realisasi', title: 'Kemitraan Hingga Selesai', desc: 'Mendampingi klien secara transparan dari konsep awal hingga bangunan berdiri kokoh dan nyaman dihuni.' },
];

const VISUAL_PHILOSOPHY = [
  {
    num: '01',
    title: 'Garis Atap Bersudut Runcing',
    desc: 'Melambangkan fokus utama perusahaan di bidang arsitektur, hunian, dan konstruksi bangunan, sekaligus mencerminkan naungan, perlindungan, serta orientasi pada standar kualitas tertinggi.',
  },
  {
    num: '02',
    title: 'Bingkai Kotak Perspektif Ruang',
    desc: 'Merepresentasikan keahlian di bidang desain interior dan tata ruang—menggambarkan kedalaman dimensi ruangan, presisi struktur, serta ketelitian dalam merancang setiap sudut bangunan.',
  },
  {
    num: '03',
    title: "Monogram 'S' dan 'D' Tersirat",
    desc: 'Huruf S dan D dilebur secara halus ke dalam garis arsitektur yang berkesinambungan. Mencerminkan alur kerja harmonis, fleksibilitas kreativitas yang menyatu dengan ketegasan teknis, serta identitas Serius Design.',
  },
  {
    num: '04',
    title: 'Garis Tipis Berkesinambungan',
    desc: 'Ketebalan garis yang halus dan menyatu dari satu elemen ke elemen lainnya melambangkan proses pengerjaan terintegrasi dari hulu ke hilir—mulai dari konsep arsitektur luar hingga detail interior di dalamnya.',
  },
  {
    num: '05',
    title: 'Tipografi Serif Klasik Modern',
    desc: "Penggunaan huruf kapital (uppercase) bergaya serif yang proporsional memberikan kesan berwibawa, matang, dapat diandalkan, dan abadi (timeless)—selaras dengan kata 'SERIUS' sebagai komitmen profesionalisme.",
  },
  {
    num: '06',
    title: 'Palet Champagne Gold & Charcoal',
    desc: 'Warna emas sampanye (#B89768) melambangkan kemewahan bersahaja (understated luxury), nilai estetika tinggi, dan kehangatan ruang; sementara arang gelap menegaskan ketegasan, integritas, dan kestabilan bisnis.',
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
                      'Merancang Ruang secara Holistik dan Terintegrasi: Menyatukan kekuatan struktur eksterior dengan kehangatan serta estetika tata ruang interior dalam satu alur perencanaan yang harmonis.',
                      'Menjunjung Tinggi Presisi dan Keseriusan Teknis: Memberikan solusi desain yang matang, terukur, dan dapat diandalkan di setiap detail konstruksi.',
                      'Menghadirkan Kemewahan yang Bersahaja (Understated Luxury): Mengutamakan kesederhanaan garis modern, material berkualitas, dan pemanfaatan ruang optimal.',
                      'Membangun Kemitraan Profesional yang Transparan: Mendampingi klien dari tahap konsep hingga realisasi pembangunan dengan komunikasi lugas dan komitmen penuh.',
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

        {/* MAKNA NAMA DAN LOGO (Layout Referensi 2 Kolom) */}
        <section className="py-24 bg-[#1e1e1e]" style={{borderTop:'1px solid var(--color-hairline)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div
              className="p-8 sm:p-12 lg:p-14"
              style={{
                background: '#242424',
                border: '1px solid rgba(184, 151, 104, 0.45)',
                borderRadius: '14px',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Kolom Kiri: Judul & Logo SERIUS DESIGN di Tengah */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center text-center space-y-8">
                  <div>
                    <h2
                      className="font-serif tracking-wider uppercase"
                      style={{fontSize:'clamp(24px, 3vw, 32px)', fontWeight:500, color:'#B89768', letterSpacing:'0.08em'}}
                    >
                      Makna Nama dan Logo
                    </h2>
                    <div className="mt-3 mx-auto" style={{width:'48px', height:'1px', background:'#B89768'}}/>
                  </div>

                  {/* Logo Besar SERIUS DESIGN */}
                  <div className="py-2 flex flex-col items-center justify-center">
                    <img
                      src="/logo-serius.png?v=2"
                      alt="Logo SERIUS DESIGN"
                      className="w-48 sm:w-56 h-auto object-contain mb-4"
                    />
                    <span
                      className="font-serif uppercase text-white"
                      style={{fontSize:'clamp(24px, 2.8vw, 30px)', fontWeight:500, letterSpacing:'0.18em'}}
                    >
                      SERIUS DESIGN
                    </span>
                  </div>
                </div>

                {/* Kolom Kanan: Daftar Bullet Makna Elemen Visual */}
                <div className="lg:col-span-7 space-y-4 lg:pl-6" style={{borderLeft:'1px solid rgba(255,255,255,0.08)'}}>
                  <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', color:'var(--color-body)', marginBottom:'12px'}}>
                    Logo <strong className="text-white">SERIUS DESIGN</strong> memadukan garis geometris arsitektural dan monogram <strong className="text-white">S-D</strong>, yang terdiri dari:
                  </p>

                  <ul className="space-y-3.5">
                    {VISUAL_PHILOSOPHY.map((item) => (
                      <li key={item.num} className="flex items-start gap-3" style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.65, color:'var(--color-body)'}}>
                        <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{background:'#B89768'}}/>
                        <span>
                          <strong className="text-white">{item.title}</strong> — {item.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPESIFIKASI SISTEM IDENTITAS VISUAL */}
        <section className="py-24" style={{background:'var(--color-surface)', borderTop:'1px solid var(--color-hairline)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif" style={{fontSize:'clamp(28px, 3.5vw, 40px)', fontWeight:500, lineHeight:1.15, color:'var(--color-ink)'}}>
                Spesifikasi Sistem Identitas Visual
              </h2>
              <div className="mx-auto mt-4 mb-5" style={{width:'48px', height:'1px', background:'#B89768'}}/>
              <p style={{fontFamily:'Inter,sans-serif', fontSize:'15px', lineHeight:1.6, color:'var(--color-body)'}}>
                Untuk menjaga konsistensi tampilan merek di seluruh media cetak maupun digital, berikut adalah standar palet warna, tipografi, dan aturan penggunaan logo SERIUS DESIGN.
              </p>
            </div>

            {/* Standar Palet Warna */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Champagne Gold', hex: '#B89768', rgb: 'RGB (184, 151, 104)', role: 'Warna utama ikon monogram & aksen kemewahan arsitektural.' },
                { name: 'Deep Espresso Charcoal', hex: '#2B2623', rgb: 'RGB (43, 38, 35)', role: 'Warna utama tipografi brand, judul dokumen, dan kontras tegas.' },
                { name: 'Warm Ivory White', hex: '#FAF8F5', rgb: 'RGB (250, 248, 245)', role: 'Warna latar belakang bersih yang memberikan kesan lapang & hangat.' },
              ].map((sw, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden"
                  style={{background:'#1e1e1e', border:'1px solid rgba(184, 151, 104, 0.35)', borderRadius:'12px'}}
                >
                  <div className="h-24 w-full" style={{background: sw.hex, borderBottom:'1px solid rgba(255,255,255,0.1)'}}/>
                  <div className="p-6 space-y-2">
                    <h3 className="font-serif text-white" style={{fontSize:'22px', fontWeight:500}}>
                      {sw.name}
                    </h3>
                    <div style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:600, color:'#B89768', letterSpacing:'0.06em'}}>
                      HEX {sw.hex} • {sw.rgb}
                    </div>
                    <p style={{fontFamily:'Inter,sans-serif', fontSize:'13px', lineHeight:1.6, color:'var(--color-body)'}}>
                      {sw.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Panduan Tipografi & Zona Aman Logo */}
            <div className="p-8 space-y-4" style={{background:'#1e1e1e', border:'1px solid var(--color-hairline)', borderRadius:'12px'}}>
              <h3 className="font-serif text-white" style={{fontSize:'24px', fontWeight:500}}>
                Panduan Tipografi &amp; Zona Aman Logo
              </h3>
              <div style={{width:'40px', height:'1px', background:'#B89768'}}/>
              <ul className="space-y-3 pt-2">
                {[
                  { label: 'Tipografi Utama (Logotype & Judul)', text: 'Menggunakan jenis huruf Serif klasik berproporsi tinggi (seperti Cinzel, Cormorant Garamond, atau Georgia) dengan spasi antarhuruf (tracking) yang lega untuk menghadirkan nuansa galeri arsitektur.' },
                  { label: 'Tipografi Pendukung (Teks Dokumen & Teknis)', text: 'Menggunakan Sans-Serif geometris yang bersih (seperti Inter, Montserrat, atau Plus Jakarta Sans) agar mudah dibaca pada gambar kerja, RAB, dan spesifikasi material.' },
                  { label: 'Zona Aman (Clear Space) & Skala Minimum', text: "Pertahankan jarak kosong minimal sebesar 1x tinggi huruf 'S' di sekeliling logo. Untuk media cetak fisik, ukuran lebar minimum logo yang disarankan adalah 25 mm agar garis tipis monogram tetap tercetak tajam." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3" style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.65, color:'var(--color-body)'}}>
                    <Check className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={2.3} style={{color:'#B89768'}}/>
                    <span><strong className="text-white">{item.label}:</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ringkasan Evolusi Konsep Desain (3 Kolom + Gambar dari PDF) */}
            <div className="p-8 space-y-6" style={{background:'#1e1e1e', border:'1px solid var(--color-hairline)', borderRadius:'12px'}}>
              <div>
                <h3 className="font-serif text-white" style={{fontSize:'24px', fontWeight:500}}>
                  Ringkasan Evolusi Konsep Desain
                </h3>
                <div className="mt-3" style={{width:'40px', height:'1px', background:'#B89768'}}/>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { img: '/evolusi-1.png?v=3', step: 'Tahap 1: Konsep Denah Awal', desc: 'Struktur garis denah lantai & atap.' },
                  { img: '/evolusi-2.png?v=3', step: 'Tahap 2: Eksplorasi Minimalis', desc: 'Penyederhanaan garis tunggal kontemporer.' },
                  { isFinal: true, step: 'Tahap 3: Final Elegan (Terpilih)', desc: 'Monogram S-D tersirat & palet Champagne Gold.', highlight: true },
                ].map((ev, i) => (
                  <div
                    key={i}
                    className="overflow-hidden flex flex-col p-6"
                    style={{
                      background: '#242424',
                      border: ev.highlight ? '1px solid #B89768' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '10px',
                    }}
                  >
                    <div className="flex items-center justify-center h-36 w-full">
                      {ev.isFinal ? (
                        <div className="flex flex-col items-center justify-center h-[104px]">
                          <img src="/logo-serius.png?v=2" alt={ev.step} className="h-20 w-auto object-contain mb-2"/>
                          <span className="font-serif uppercase text-white leading-none" style={{fontSize:'16px', fontWeight:500, letterSpacing:'0.16em'}}>
                            SERIUS DESIGN
                          </span>
                        </div>
                      ) : (
                        <img src={ev.img} alt={ev.step} className="h-[104px] w-auto object-contain"/>
                      )}
                    </div>
                    <div className="pt-4 mt-2 text-center space-y-1.5 flex-1 flex flex-col justify-start" style={{borderTop:'1px solid rgba(255,255,255,0.08)'}}>
                      <div className="font-serif" style={{fontSize:'17px', fontWeight:600, color: ev.highlight ? '#B89768' : '#FFFFFF'}}>
                        {ev.step}
                      </div>
                      <p style={{fontFamily:'Inter,sans-serif', fontSize:'13px', lineHeight:1.5, color:'var(--color-body)'}}>
                        {ev.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* APLIKASI MOCKUP PRODUK & IDENTITAS STUDIO */}
        <section className="py-24 bg-[#1e1e1e]" style={{borderTop:'1px solid var(--color-hairline)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif" style={{fontSize:'clamp(28px, 3.5vw, 40px)', fontWeight:500, lineHeight:1.15, color:'var(--color-ink)'}}>
                Aplikasi Identitas &amp; Ruang Studio
              </h2>
              <div className="mx-auto mt-4 mb-5" style={{width:'48px', height:'1px', background:'#B89768'}}/>
              <p style={{fontFamily:'Inter,sans-serif', fontSize:'15px', lineHeight:1.6, color:'var(--color-body)'}}>
                Penerapan identitas visual SERIUS DESIGN pada perangkat presentasi klien dan elemen interior ruang studio.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 space-y-4 flex flex-col justify-between" style={{background:'#242424', border:'1px solid rgba(184, 151, 104, 0.35)', borderRadius:'12px'}}>
                <div className="space-y-4">
                  <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:600, letterSpacing:'1.2px', textTransform:'uppercase', color:'#B89768'}}>
                    01 • Materi Cetak Eksklusif
                  </span>
                  <h3 className="font-serif text-white" style={{fontSize:'26px', fontWeight:500, lineHeight:1.25}}>
                    Perangkat Presentasi Klien
                  </h3>
                  <div style={{width:'40px', height:'1px', background:'#B89768'}}/>
                  <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.7, color:'var(--color-body)'}}>
                    Penerapan teknik emboss dan hot-foil stamping emas sampanye di atas kertas katun bertekstur gading untuk buku portofolio proyek (hardcover), kartu nama eksekutif, serta plakat sampel material logam perunggu gelap.
                  </p>
                </div>
                <div className="pt-4 flex flex-wrap gap-2">
                  {['Buku Portofolio Hardcover', 'Kartu Nama Eksekutif', 'Plakat Sampel Material'].map((tag) => (
                    <span key={tag} className="px-3 py-1.5" style={{fontFamily:'Inter,sans-serif', fontSize:'11px', color:'#B89768', background:'rgba(184,151,104,0.1)', border:'1px solid rgba(184,151,104,0.3)'}}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden flex flex-col" style={{background:'#242424', border:'1px solid rgba(184, 151, 104, 0.35)', borderRadius:'12px'}}>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img src="/studio-serius.jpg?v=3" alt="Papan Nama Arsitektural 3D SERIUS DESIGN" className="w-full h-full object-cover"/>
                </div>
                <div className="p-8 space-y-3">
                  <span style={{fontFamily:'Inter,sans-serif', fontSize:'12px', fontWeight:600, letterSpacing:'1.2px', textTransform:'uppercase', color:'#B89768'}}>
                    02 • Interior Resepsionis Studio
                  </span>
                  <h3 className="font-serif text-white" style={{fontSize:'24px', fontWeight:500, lineHeight:1.25}}>
                    Papan Nama Arsitektural 3D
                  </h3>
                  <p style={{fontFamily:'Inter,sans-serif', fontSize:'14px', lineHeight:1.7, color:'var(--color-body)'}}>
                    Instalasi huruf timbul berbahan kuningan brushed champagne gold dan logam gelap di atas dinding batu alam limestone, menciptakan kesan pertama yang berwibawa dan hangat saat menyambut klien di kantor studio.
                  </p>
                </div>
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

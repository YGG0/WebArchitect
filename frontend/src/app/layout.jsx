import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import './globals.css';

export const metadata = {
    title: 'SERIUS DESIGN | Studio Arsitektur, Desain Rumah, Interior & Bangunan',
    description: 'Studio Arsitektur, Desain Rumah, Interior & Konstruksi Bangunan. Menyatukan ketegasan struktur arsitektur dengan kehangatan ruang interior yang berkelas dan abadi.',
    keywords: [
        'serius design',
        'jasa arsitek rumah mewah',
        'desain rumah modern tropis',
        'desain interior rumah',
        'arsitektur dan konstruksi bangunan',
        'biro arsitek indonesia'
    ],
    openGraph: {
        title: 'SERIUS DESIGN - Studio Arsitektur, Desain Rumah, Interior & Bangunan',
        description: 'Menyatukan ketegasan struktur arsitektur dengan kehangatan ruang interior yang berkelas dan abadi.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
    },
};

export default function RootLayout({ children }) {
    return (
      <html lang="id" suppressHydrationWarning className="h-full antialiased">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body suppressHydrationWarning className="min-h-full flex flex-col font-sans bg-[#1e1e1e] text-[#f5f5f5] selection:bg-[#64000D] selection:text-white">
          {children}
          <FloatingWhatsApp />
        </body>
      </html>
    );
}

import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { Cairo, Noto_Kufi_Arabic } from 'next/font/google';

const cairo = Cairo({ subsets: ['arabic'], variable: '--font-cairo' });
const notoKufi = Noto_Kufi_Arabic({ subsets: ['arabic'], variable: '--font-noto-kufi' });

export const metadata: Metadata = {
  title: 'مكتب إنجاز للخدمات العامة | إنجاز فوري وموثوق',
  description: 'ننجز معاملاتك الحكومية، التأشيرات، والإقامات في أسرع وقت. خدمة احترافية ومضمونة.',
};

import { ThemeProvider } from '@/components/ThemeProvider';

export default function RootLayout({children}: {children: React.ReactNode}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "مكتب إنجاز للخدمات العامة",
    "image": "https://images.unsplash.com/photo-1541888057287-251c2eb22606?q=80&w=1600&h=900&auto=format&fit=crop",
    "url": "https://injaz-services.example.com",
    "telephone": "0533347976",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "طريق الملك فهد",
      "addressLocality": "الرياض",
      "addressCountry": "SA"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "21:00"
    }
  };

  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${notoKufi.variable} font-sans`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-white text-gray-900 dark:bg-[#0a0f1e] dark:text-gray-100">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

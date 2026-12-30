import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { organizationGraph } from '@/lib/structuredData';
import { siteUrl } from '@/lib/seo';
import { live } from '@/lib/studio';
import './globals.css';

const inter = localFont({ src: './fonts/inter.woff2', weight: '100 900', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Orcacast',
  manifest: '/site.webmanifest',
  robots: { index: live, follow: live },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationGraph()} />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { headers } from 'next/headers';
import './globals.css';
import { ToasterProvider } from '@/components/providers/ToasterProvider';
import { SITE_CONFIG, BRAND } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Practical AI, Digital Skills and Business Setup`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  icons: {
    // BuduTech brand assets in public/brand/ (18 December 2026 pack).
    icon: BRAND.favicon,
    apple: BRAND.appleIcon,
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The CSP nonce for this request, set by the middleware as x-nonce.
  // Exposed on the document element so client code that creates script
  // tags (the Paystack loader) can set the matching nonce on them
  // (security fix, 11 Dec 2026). Absent on statically prerendered pages,
  // which render no scripts that need it.
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <html lang="en" data-nonce={nonce}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}

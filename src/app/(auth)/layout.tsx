import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-btlight/60 relative">
      <div className="absolute inset-0 hero-grid opacity-15 pointer-events-none" />
      <div className="mb-6 relative z-10 text-center">
        <Link href="/" className="inline-flex flex-col items-center gap-1.5 group">
          <BrandLogo className="h-12" />
          <div className="text-xs font-semibold text-btnavy uppercase tracking-wider">
            BuduTech Academy
          </div>
        </Link>
      </div>
      <div className="w-full max-w-md relative z-10">{children}</div>
      <div className="mt-8 text-center text-xs text-btmuted relative z-10">
        &copy; {new Date().getFullYear()} BuduTech Services Limited. Port Harcourt, Nigeria.
      </div>
    </div>
  );
}

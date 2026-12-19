'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Search } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/BrandLogo';

export default function CertificateVerificationSearchPage() {
  const router = useRouter();
  const [certNumber, setCertNumber] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = certNumber.trim();
    if (trimmed) {
      router.push(`/certificates/verify/${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="min-h-screen bg-btlight/60 py-16 px-4 sm:px-6">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center mb-4">
            <BrandLogo className="h-10" />
          </Link>
          <div className="eyebrow">Credential Verification Registry</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-btdark mt-2 tracking-tight">
            Verify a BuduTech Academy Certificate
          </h1>
          <p className="text-xs sm:text-sm text-btmuted mt-1 max-w-md mx-auto">
            Check that a certificate was issued by BuduTech Academy. Enter the certificate ID exactly as printed.
          </p>
        </div>

        <Card className="border border-[#D5E1ED] shadow-bthover bg-white p-6 sm:p-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="certNumber" className="text-xs font-bold text-btdark">
                Certificate Registration Number
              </label>
              <div className="relative">
                <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-btnavy" />
                <Input
                  id="certNumber"
                  type="text"
                  required
                  value={certNumber}
                  onChange={(e) => setCertNumber(e.target.value)}
                  placeholder="e.g. BT-CERT-2026-001-XXXXXXXX"
                  className="pl-11 h-12 text-sm font-mono uppercase"
                />
              </div>
              <span className="text-[11px] text-btmuted block">
                The certificate number is printed at the bottom of the digital credential.
              </span>
            </div>

            <Button
              type="submit"
              className="w-full btn-primary h-12 text-sm font-bold flex items-center justify-center gap-2"
            >
              <Search className="h-4 w-4" />
              <span>Verify Credential Status</span>
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

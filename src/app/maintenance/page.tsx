import React from 'react';
import Link from 'next/link';
import { ShieldAlert, Wrench, Mail, Phone } from 'lucide-react';
import { createPublicClient } from '@/lib/supabase/server';
import { BrandLogo } from '@/components/BrandLogo';

export const dynamic = 'force-dynamic';

export default async function MaintenancePage() {
  const supabase = createPublicClient();
  const { data: settings } = await supabase
    .from('platform_settings')
    .select('academy_name, support_email, support_phone')
    .eq('id', 1)
    .maybeSingle();

  const academyName = settings?.academy_name || 'BuduTech Academy';
  const supportEmail = settings?.support_email || 'academy@budutech.app';
  const supportPhone = settings?.support_phone?.trim() || '';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 text-center space-y-6">
        <div className="flex justify-center">
          <BrandLogo className="h-10" />
        </div>

        <div className="h-14 w-14 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
          <Wrench className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-btdark tracking-tight">
            Scheduled Maintenance
          </h1>
          <p className="text-sm text-btmuted leading-relaxed">
            {academyName} is currently undergoing scheduled maintenance to improve your learning experience. We&apos;ll be back online shortly.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-btdark">
          <div className="font-bold text-slate-700">Need urgent assistance?</div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-btmuted">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-btnavy" />
              <span>{supportEmail}</span>
            </span>
            {supportPhone ? (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-btnavy" />
                <span>{supportPhone}</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/login"
            className="text-xs font-bold text-btnavy hover:underline inline-flex items-center gap-1.5"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Administrator Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

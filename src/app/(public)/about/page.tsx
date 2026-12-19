import React from 'react';
import Link from 'next/link';
import { Shield, Users, Zap, MapPin, Mail, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata = {
  title: 'About BuduTech Academy',
  description: 'BuduTech Academy provides practical AI, digital skills and business setup education from BuduTech Services Limited, Port Harcourt, Nigeria.',
};

export default function AboutPage() {
  return (
    <div className="py-12 space-y-16">
      <section className="container-bt">
        <div className="max-w-3xl space-y-4">
          <div className="eyebrow">About BuduTech Academy</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-btdark tracking-tight leading-tight">
            Practical skills for work, business and the future of work.
          </h1>
          <p className="text-base sm:text-lg text-btmuted leading-relaxed">
            BuduTech Academy is the education arm of BuduTech Services Limited in Port Harcourt, Rivers State.
          </p>
          <p className="text-base sm:text-lg text-btmuted leading-relaxed">
            We teach practical AI, digital skills and business setup. Lessons are clear, step by step, and built around real tasks.
          </p>
        </div>
      </section>

      <section className="container-bt">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-bt p-8 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-btnavy-50 text-btnavy flex items-center justify-center">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-btdark">Practical, Step By Step</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              You learn by doing. Each lesson breaks a real task into clear steps you can follow and repeat on your own.
            </p>
          </div>

          <div className="card-bt p-8 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-btnavy-50 text-btnavy flex items-center justify-center">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-btdark">Honest Guidance</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              We explain what a tool or process can do, what it cannot do, and what it costs where that matters. No hype, and no invented results.
            </p>
          </div>

          <div className="card-bt p-8 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-btnavy-50 text-btnavy flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-btdark">Built For Beginners And Builders</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              Courses are written for students, professionals and business owners who want usable skills, whether you are starting out or building something of your own.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-btlight py-16 border-y border-[#E1EBF5]">
        <div className="container-bt grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="eyebrow">Corporate Background</div>
            <h2 className="text-3xl font-extrabold text-btdark tracking-tight">
              BuduTech Services Limited
            </h2>
            <p className="text-sm text-btmuted leading-relaxed">
              BuduTech Services Limited is a business and technology solutions company registered in Nigeria.
            </p>
            <p className="text-sm text-btmuted leading-relaxed">
              BuduTech Academy is where we teach what we practise: AI and digital skills, CAC business setup, and access to global learning through the Coursera Shortcut.
            </p>
            <div className="space-y-3 text-sm text-btdark">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-btnavy shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-btnavy shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </div>
            </div>
          </div>

          <div className="card-bt p-8 bg-white border border-[#D5E1ED] space-y-5">
            <h3 className="text-lg font-bold text-btdark">Our Commitment to Learners</h3>
            <div className="space-y-3 text-xs sm:text-sm text-btdark/80">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-btnavy shrink-0" />
                <span>Clear lessons, in short and practical steps</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-btnavy shrink-0" />
                <span>Examples and resources you can use as you learn</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-btnavy shrink-0" />
                <span>A clear way to ask questions through the contact page</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-btnavy shrink-0" />
                <span>Course access terms stated clearly before you enrol</span>
              </div>
            </div>
            <div className="pt-2">
              <Link href="/courses" className="btn-primary text-xs py-2.5 px-6">
                Explore Our Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

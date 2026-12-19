'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import toast from 'react-hot-toast';
import { submitContactMessage } from '@/actions/contact';

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await submitContactMessage(new FormData(e.currentTarget));
      if ('error' in result && result.error) {
        toast.error(result.error);
        return;
      }
      setSubmitted(true);
      toast.success('Your message has been received! Our team will reply shortly.');
    } catch {
      toast.error('Your message could not be sent. Please email academy@budutech.app.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 space-y-12">
      <section className="container-bt">
        <div className="max-w-2xl space-y-3">
          <div className="eyebrow">Contact & Advisory</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-btdark tracking-tight">
            Get in touch with BuduTech Academy
          </h1>
          <p className="text-sm sm:text-base text-btmuted leading-relaxed">
            Have a question about a course, enrolment, or training for your team? Send us a message.
          </p>
          <p className="text-sm sm:text-base text-btmuted leading-relaxed">
            We reply by email. Please use an email address you check often.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            <div className="card-bt p-6 space-y-4">
              <h3 className="font-bold text-base text-btdark">BuduTech Academy</h3>
              <div className="space-y-3 text-xs sm:text-sm text-btdark/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-btnavy shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-btnavy shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-btnavy">
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="card-bt p-6 bg-emerald-50 border-emerald-200 space-y-3">
              <h4 className="font-bold text-sm text-emerald-950">Email Us Directly</h4>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Prefer email? Write to academy@budutech.app and tell us which course you are asking about.
              </p>
              <a
                href="mailto:academy@budutech.app"
                className="btn-pill bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
              >
                <span>Email academy@budutech.app</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card-bt p-8 border border-[#D5E1ED]">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto font-bold text-xl">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-btdark">Message Dispatched</h3>
                  <p className="text-sm text-btmuted max-w-md mx-auto">
                    Thank you for reaching out to BuduTech Academy. We will reply to the email address you gave us.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-btdark">Your Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="e.g. Chukwuemeka O."
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D5E1ED] text-sm focus:outline-none focus:ring-2 focus:ring-btnavy"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-btdark">Email Address</label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D5E1ED] text-sm focus:outline-none focus:ring-2 focus:ring-btnavy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-btdark">Phone Number (optional)</label>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="+234..."
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D5E1ED] text-sm focus:outline-none focus:ring-2 focus:ring-btnavy"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-btdark">Course of Interest</label>
                      <select name="courseInterest" className="w-full h-11 px-3.5 rounded-xl border border-[#D5E1ED] text-sm focus:outline-none focus:ring-2 focus:ring-btnavy bg-white">
                        <option>General Inquiry</option>
                        <option>AI and Digital Skills</option>
                        <option>CAC Business Setup</option>
                        <option>Coursera Shortcut</option>
                        <option>Training for a Team or Organisation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-btdark">Your Message</label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Please let us know how we can assist you..."
                      className="w-full p-3.5 rounded-xl border border-[#D5E1ED] text-sm focus:outline-none focus:ring-2 focus:ring-btnavy"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary w-full py-3 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

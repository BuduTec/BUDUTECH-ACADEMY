import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Frequently Asked Questions | BuduTech Academy',
  description: 'Answers to common questions about BuduTech Academy courses, enrolment, payments and course delivery.',
};

const FAQS = [
  {
    q: 'How are the courses delivered?',
    a: 'Courses are online. Once enrolled, you sign in to your dashboard, work through the lessons in order, and use any notes or resources included with your course.',
  },
  {
    q: 'Do I need any special software to take a course?',
    a: 'Each course page lists what you need before you enrol. Where a course uses a tool, we say so plainly, including whether a free version is enough to follow along.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Payment options are confirmed with you when you enrol. If you have a question about payment, please reach out through our Contact page.',
  },
  {
    q: 'How long do I have access to my enrolled courses?',
    a: 'Access terms are stated on each course page before you enrol. If anything is unclear, ask us through the Contact page before you pay.',
  },
  {
    q: 'Can our organisation sponsor a group of learners?',
    a: 'Tell us what your team needs to learn through the Contact page. We will confirm what we can offer, and the cost, before you commit to anything.',
  },
  {
    q: 'Will I receive a certificate upon completion?',
    a: 'Where a course includes a certificate, the course page says so, together with what you must complete to earn it. Certificates issued by BuduTech Academy can be verified on this site.',
  },
];

export default function FaqPage() {
  return (
    <div className="py-12 space-y-12">
      <section className="container-bt">
        <div className="max-w-2xl space-y-3">
          <div className="eyebrow">Help & Clarity</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-btdark tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-btmuted leading-relaxed">
            What you need to know about course format, payments and getting started.
          </p>
        </div>

        <div className="mt-10 max-w-3xl space-y-4">
          {FAQS.map((faq, i) => (
            <details
              key={i}
              className="group card-bt p-6 transition-all duration-200 open:border-btnavy"
            >
              <summary className="font-bold text-base text-btdark cursor-pointer list-none flex items-center justify-between">
                <span>{faq.q}</span>
                <span className="ml-4 text-btnavy font-bold text-lg group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm text-btmuted leading-relaxed border-t border-[#EAF0F6] pt-3">
                {faq.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 p-8 card-bt bg-btlight text-center max-w-2xl mx-auto space-y-3">
          <h3 className="font-bold text-base text-btdark">Still have unanswered questions?</h3>
          <p className="text-xs text-btmuted leading-relaxed">
            Send us a message and we will reply by email.
          </p>
          <div className="pt-2">
            <Link href="/contact" className="btn-primary text-xs py-2.5 px-6">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

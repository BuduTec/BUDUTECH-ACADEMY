import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Award, CheckCircle2, Zap, Sparkles, Users } from 'lucide-react';
import { createPublicClient } from '@/lib/supabase/server';
import { CourseCard } from '@/components/CourseCard';
import { COURSE_CATEGORIES } from '@/lib/constants';
import { Course } from '@/types';

export const revalidate = 60;

export default async function HomePage() {
  let courses: Course[] = [];
  try {
    const supabase = createPublicClient();
    const { data: coursesData } = await supabase
      .from('courses')
      .select(`
        *,
        course_prices(currency, amount, compare_at_amount),
        course_images(id, image_url, sort_order, created_at),
        category:categories(id, name, slug)
      `)
      .order('sort_order', { ascending: true })
      .limit(6);

    courses = (coursesData as unknown as Course[]) || [];
  } catch (err) {
    console.error('[HomePage] Supabase fetch error:', err);
  }

  // Database only (Phase 1): no seeded-course fallback. An empty catalogue
  // shows the honest empty state until the first real course is published.
  // RLS (courses_public_published) already limits this to published courses.

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative hero-grid text-white pt-24 pb-28 overflow-hidden">
        <div className="container-bt relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="eyebrow bg-white/10 text-btgreen border-white/20 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-btgreen" />
              <span>BUDUTECH ACADEMY, PORT HARCOURT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Learn practical skills{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-btgreen to-blue-200">
                you can use every day.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              Practical education in AI, digital skills and business setup.
            </p>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              Learn step by step, at your own pace, with clear lessons and practical examples.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link href="/courses" className="btn-green text-base font-bold py-3.5 px-8 flex items-center gap-2 group shadow-lg">
                <span>Browse Courses</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#how-it-works"
                className="btn-pill bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 px-7 border border-white/20 backdrop-blur-sm transition-colors"
              >
                How It Works
              </Link>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-btgreen" />
                <span>Practical AI and digital skills</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-btgreen" />
                <span>Clear business setup guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-btgreen" />
                <span>Learn online, at your own pace</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="-mt-12 relative z-20">
        <div className="container-bt">
          <div className="card-bt bg-white p-8 sm:p-10 shadow-bthover border border-[#D9E6F2]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-[#E1EBF5]">
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-btnavy">AI</div>
                <div className="text-xs sm:text-sm font-semibold text-btdark uppercase tracking-wider">
                  And Digital Skills
                </div>
                <p className="text-xs text-btmuted">Practical tools for work and business</p>
              </div>
              <div className="space-y-1 pt-6 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-btnavy">100%</div>
                <div className="text-xs sm:text-sm font-semibold text-btdark uppercase tracking-wider">
                  Online & Flexible
                </div>
                <p className="text-xs text-btmuted">Learn at your own pace anytime</p>
              </div>
              <div className="space-y-1 pt-6 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-btnavy">Port Harcourt</div>
                <div className="text-xs sm:text-sm font-semibold text-btdark uppercase tracking-wider">
                  Nigeria Based
                </div>
                <p className="text-xs text-btmuted">BuduTech Services Limited</p>
              </div>
              <div className="space-y-1 pt-6 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-btnavy">Hands-on</div>
                <div className="text-xs sm:text-sm font-semibold text-btdark uppercase tracking-wider">
                  Practical Learning
                </div>
                <p className="text-xs text-btmuted">Clear steps and real examples</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="container-bt">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="eyebrow mb-2">Curriculum Spotlight</div>
            <h2 className="text-3xl font-extrabold text-btdark tracking-tight">
              Featured Courses
            </h2>
            <p className="mt-2 text-btmuted text-sm sm:text-base max-w-xl">
              Courses are listed here as they are published. Browse the catalogue to see what is available now.
            </p>
          </div>
          <Link href="/courses" className="btn-outline self-start md:self-auto flex items-center gap-2">
            <span>Explore All Courses</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="card-bt p-12 text-center space-y-3">
            <BookOpen className="h-10 w-10 text-btnavy mx-auto" />
            <h3 className="text-lg font-bold text-btdark">Courses Being Prepared</h3>
            <p className="text-sm text-btmuted max-w-md mx-auto">
              New courses are being prepared. Please check back shortly, or contact us and we will tell you what is coming.
            </p>
          </div>
        )}
      </section>

      {/* Categories Grid */}
      <section className="bg-btlight py-20 border-y border-[#E1EBF5]">
        <div className="container-bt">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eyebrow mb-2">Specializations</div>
            <h2 className="text-3xl font-extrabold text-btdark tracking-tight">
              Explore By Topic
            </h2>
            <p className="mt-2 text-btmuted text-sm sm:text-base">
              Start with the topic that fits your goal. Each course page explains who it is for and what you will learn.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/courses?category=${cat.slug}`}
                className="card-bt card-bt-hover p-7 bg-white flex flex-col justify-between group"
              >
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-btnavy-50 text-btnavy flex items-center justify-center mb-5 group-hover:bg-btnavy group-hover:text-white transition-colors">
                    <Zap className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-btdark group-hover:text-btnavy transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-btmuted leading-relaxed">
                    Practical lessons with clear steps, examples and checks for understanding.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-btnavy">
                  <span>Browse Category</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}

            <div className="card-bt p-7 bg-hero-gradient text-white flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-white/10 text-btgreen flex items-center justify-center mb-5">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  Training For Teams
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Tell us what your team needs to learn. We will confirm what we can offer before you commit to anything.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="btn-green text-xs font-bold py-2.5 px-5 inline-flex items-center gap-1.5"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container-bt">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow mb-2">Step-by-Step Pathway</div>
          <h2 className="text-3xl font-extrabold text-btdark tracking-tight">
            How Learning Works at BuduTech Academy
          </h2>
          <p className="mt-2 text-btmuted text-sm sm:text-base">
            Three straightforward steps, from choosing a course to applying what you learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-bt p-8 text-center relative space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-btnavy-50 text-btnavy font-extrabold text-xl flex items-center justify-center mx-auto shadow-sm">
              01
            </div>
            <h3 className="text-lg font-bold text-btdark">Browse & Select</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              Explore the catalogue. Review each course outline, who it is for, and any lesson previews before you enrol.
            </p>
          </div>

          <div className="card-bt p-8 text-center relative space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-btnavy-50 text-btnavy font-extrabold text-xl flex items-center justify-center mx-auto shadow-sm">
              02
            </div>
            <h3 className="text-lg font-bold text-btdark">Enrol & Get Access</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              Choose a course and enrol to get access to its lessons, notes and quizzes once your enrolment is confirmed.
            </p>
          </div>

          <div className="card-bt p-8 text-center relative space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-btnavy-50 text-btnavy font-extrabold text-xl flex items-center justify-center mx-auto shadow-sm">
              03
            </div>
            <h3 className="text-lg font-bold text-btdark">Learn & Apply</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              Work through the lessons in order. Use the notes, examples and quizzes to check your understanding as you go.
            </p>
          </div>
        </div>
      </section>

      {/* Student Testimonials Placeholder (Empty state) */}
      <section className="container-bt">
        <div className="card-bt p-10 bg-btlight/60 border-dashed border-2 border-[#D1E0EE] text-center space-y-4">
          <Award className="h-10 w-10 text-btnavy mx-auto" />
          <h3 className="text-xl font-bold text-btdark">Student Reviews</h3>
          <p className="text-sm text-btmuted max-w-xl mx-auto leading-relaxed">
            We do not publish reviews we cannot verify. Real student feedback will appear here as learners complete courses and give permission to share it.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container-bt">
        <div className="rounded-[28px] hero-grid text-white p-10 sm:p-14 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl space-y-6 relative z-10">
            <span className="eyebrow bg-white/10 text-btgreen border-white/20">
              Start Where You Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to build practical skills for work and business?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Start with one course. Learn at your own pace, and apply each lesson to your work or your business.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link href="/courses" className="btn-green font-bold py-3 px-8 text-sm">
                Browse Courses
              </Link>
              <Link
                href="/contact"
                className="btn-pill bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 text-sm border border-white/20 transition-colors"
              >
                Speak With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

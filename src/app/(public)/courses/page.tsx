import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { CourseCard } from '@/components/CourseCard';
import { COURSE_CATEGORIES } from '@/lib/constants';
import { Course } from '@/types';
import Link from 'next/link';
import { Search, BookOpen } from 'lucide-react';

interface CoursesPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
}

export const dynamic = 'force-dynamic';

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const { category, q } = await searchParams;
  let courses: Course[] = [];

  try {
    const supabase = await createClient();

    let query = supabase
      .from('courses')
      .select(`
        *,
        course_prices(currency, amount, compare_at_amount),
        course_images(id, image_url, sort_order, created_at),
        category:categories(id, name, slug)
      `)
      .order('sort_order', { ascending: true });

    if (category) {
      const { data: catRecord } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', category)
        .single();

      if (catRecord) {
        query = query.eq('category_id', catRecord.id);
      }
    }

    if (q && q.trim() !== '') {
      query = query.ilike('title', `%${q.trim()}%`);
    }

    const { data: coursesData } = await query;
    courses = (coursesData as unknown as Course[]) || [];
  } catch {
    courses = [];
  }

  // Database only (Phase 1): no seeded-course fallback. An empty catalogue
  // shows the honest empty state until the first real course is published.
  // RLS (courses_public_published) already limits this to published courses.

  return (
    <div className="py-12 space-y-10">
      <section className="container-bt">
        <div className="max-w-2xl space-y-3">
          <div className="eyebrow">Course Catalogue</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-btdark tracking-tight">
            BuduTech Academy Courses
          </h1>
          <p className="text-btmuted text-sm sm:text-base leading-relaxed">
            Practical AI, digital skills and business setup courses.
          </p>
          <p className="text-btmuted text-sm sm:text-base leading-relaxed">
            Each course page explains who it is for, what you will learn, and what it costs before you enrol.
          </p>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <form method="GET" action="/courses" className="relative flex-1 max-w-md">
            {category && <input type="hidden" name="category" value={category} />}
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-btmuted" />
            <input
              type="text"
              name="q"
              defaultValue={q || ''}
              placeholder="Search courses by topic (e.g. AI, CAC)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#D5E1ED] bg-white text-sm text-btdark placeholder:text-btmuted focus:outline-none focus:ring-2 focus:ring-btnavy focus:border-transparent transition-all"
            />
          </form>

          {(category || q) && (
            <Link
              href="/courses"
              className="text-xs font-semibold text-btnavy hover:underline self-center"
            >
              Reset all filters
            </Link>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href={q ? `/courses?q=${encodeURIComponent(q)}` : '/courses'}
            className={`btn-pill text-xs py-2 px-4 transition-all ${
              !category
                ? 'bg-btnavy text-white shadow-sm font-bold'
                : 'bg-white text-btdark border border-[#D1E0EE] hover:bg-btlight'
            }`}
          >
            All Courses
          </Link>
          {COURSE_CATEGORIES.map((cat) => {
            const isActive = category === cat.slug;
            const href = q
              ? `/courses?category=${cat.slug}&q=${encodeURIComponent(q)}`
              : `/courses?category=${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={href}
                className={`btn-pill text-xs py-2 px-4 transition-all ${
                  isActive
                    ? 'bg-btnavy text-white shadow-sm font-bold'
                    : 'bg-white text-btdark border border-[#D1E0EE] hover:bg-btlight'
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-bt">
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="card-bt p-12 text-center space-y-4 max-w-lg mx-auto">
            <BookOpen className="h-12 w-12 text-btmuted mx-auto" />
            <h3 className="text-lg font-bold text-btdark">No matching courses found</h3>
            <p className="text-sm text-btmuted leading-relaxed">
              We couldn&apos;t find any courses matching your search criteria. Try a different keyword or view all courses.
            </p>
            <div className="pt-2">
              <Link href="/courses" className="btn-primary text-xs py-2 px-5">
                Clear Filters
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

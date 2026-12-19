import { createClient } from '@/lib/supabase/server';

/**
 * Instructor Hub course scope. Admins and super_admins manage every
 * course; a plain instructor only their own
 * (courses.instructor_id = their id). This keeps the hub working for
 * any admin even before course ownership data is fully assigned.
 */
export async function canManageAllCourses(userId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, is_active')
    .eq('id', userId)
    .maybeSingle();
  return (
    profile?.is_active !== false &&
    (profile?.role === 'admin' || profile?.role === 'super_admin')
  );
}

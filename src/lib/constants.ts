// NOTE: there is no seeded-course fallback catalogue in code. Courses
// are database-driven, so an empty catalogue shows the honest empty
// state until real courses are published. Do not re-add seeded courses
// with invented prices or published status here.

export const SITE_CONFIG = {
  name: 'BuduTech Academy',
  companyName: 'BuduTech Services Limited',
  description:
    'Practical AI, digital skills and business setup education from BuduTech Services Limited, Port Harcourt, Nigeria.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://academy.budutech.app',
  ogImage: '/opengraph-image',
  contact: {
    email: 'info@budutech.app',
    supportEmail: 'academy@budutech.app',
    address: 'Port Harcourt, Rivers State, Nigeria',
  },
  socials: {
    facebook: 'https://www.facebook.com/547870392272302',
    website: 'https://budutech.app',
  },
  brand: {
    btnavy: '#082A5E',
    btdark: '#041631',
    btmuted: '#5B6B7F',
    btlight: '#F2F5F9',
    btgreen: '#15965C',
  },
  currency: 'NGN',
  defaultCountry: 'NG',
} as const;

export const BRAND = {
  // BuduTech logo assets, copied into public/brand/ from the
  // 18 December 2026 brand pack (academy variants). The navy lockup is
  // for light surfaces. The white lockup is for navy or dark surfaces.
  // Never stretch the logo or place it on busy photos.
  logo: '/brand/academy-header-logo-navy.svg',
  logoDark: '/brand/academy-header-logo-white.svg',
  favicon: '/brand/academy-favicon.svg',
  appleIcon: '/brand/academy-apple-touch-icon.svg',
} as const;

export const COURSE_DIFFICULTIES = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
] as const;

// Category names and slugs shown in public filters and the footer.
// Keep these in step with the categories seeded in the database.
export const COURSE_CATEGORIES = [
  { name: 'AI and Digital Skills', slug: 'ai-digital-skills' },
  { name: 'CAC Business Setup', slug: 'cac-business-setup' },
  { name: 'Coursera Shortcut', slug: 'coursera-shortcut' },
] as const;

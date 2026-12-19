-- BuduTech Academy seed: draft course shells only.
--
-- These three shells are placeholders for planning. Each course is
-- status 'draft' (unpublished), has price NULL and no course_prices
-- rows, and has no modules, lessons or assessments. Curriculum,
-- pricing and launch dates must be confirmed by BuduTech Academy
-- before any shell is published. Do not publish a shell as-is.

-- Insert categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('AI and Digital Skills', 'ai-and-digital-skills', 'Draft category shell. Description to be confirmed before launch.', 1),
  ('Business Setup', 'business-setup', 'Draft category shell. Description to be confirmed before launch.', 2),
  ('Global Skills Access', 'global-skills-access', 'Draft category shell. Description to be confirmed before launch.', 3)
ON CONFLICT (slug) DO NOTHING;

-- Insert draft course shells (no price, no curriculum)
INSERT INTO courses (title, slug, description, short_description, category_id, status, price, currency, mode, sort_order) VALUES
  ('AI and Digital Skills', 'ai-and-digital-skills',
   'Draft course shell. Curriculum, pricing and launch date to be confirmed by BuduTech Academy before publication.',
   'Draft course shell. Details to be confirmed.',
   (SELECT id FROM categories WHERE slug = 'ai-and-digital-skills'), 'draft', NULL, 'NGN', 'Online', 1),
  ('CAC Business Setup', 'cac-business-setup',
   'Draft course shell. Curriculum, pricing and launch date to be confirmed by BuduTech Academy before publication.',
   'Draft course shell. Details to be confirmed.',
   (SELECT id FROM categories WHERE slug = 'business-setup'), 'draft', NULL, 'NGN', 'Online', 2),
  ('Coursera Shortcut', 'coursera-shortcut',
   'Draft course shell. Curriculum, pricing and launch date to be confirmed by BuduTech Academy before publication.',
   'Draft course shell. Details to be confirmed.',
   (SELECT id FROM categories WHERE slug = 'global-skills-access'), 'draft', NULL, 'NGN', 'Online', 3)
ON CONFLICT (slug) DO NOTHING;

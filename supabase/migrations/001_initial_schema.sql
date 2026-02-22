-- HerbalWisdom Database Schema
-- Migration: 001_initial_schema

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- DISEASES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.diseases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  detailed_description TEXT,
  symptoms TEXT[] DEFAULT '{}',
  category TEXT,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  image_url TEXT,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_diseases_slug ON public.diseases(slug);
CREATE INDEX idx_diseases_category ON public.diseases(category);
CREATE INDEX idx_diseases_visible ON public.diseases(is_visible);

ALTER TABLE public.diseases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visible diseases are viewable by everyone"
  ON public.diseases FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can manage diseases"
  ON public.diseases FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ============================================================
-- REMEDIES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.remedies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  scientific_name TEXT,
  description TEXT NOT NULL,
  preparation TEXT,
  usage_instructions TEXT,
  dosage TEXT,
  duration TEXT,
  safety_precautions TEXT[] DEFAULT '{}',
  ingredients TEXT[] DEFAULT '{}',
  category TEXT,
  image_url TEXT,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_remedies_slug ON public.remedies(slug);
CREATE INDEX idx_remedies_category ON public.remedies(category);
CREATE INDEX idx_remedies_visible ON public.remedies(is_visible);

ALTER TABLE public.remedies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visible remedies are viewable by everyone"
  ON public.remedies FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can manage remedies"
  ON public.remedies FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ============================================================
-- DISEASE_REMEDIES (junction table)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.disease_remedies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  disease_id UUID NOT NULL REFERENCES public.diseases(id) ON DELETE CASCADE,
  remedy_id UUID NOT NULL REFERENCES public.remedies(id) ON DELETE CASCADE,
  effectiveness TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(disease_id, remedy_id)
);

CREATE INDEX idx_disease_remedies_disease ON public.disease_remedies(disease_id);
CREATE INDEX idx_disease_remedies_remedy ON public.disease_remedies(remedy_id);

ALTER TABLE public.disease_remedies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Disease remedies are viewable by everyone"
  ON public.disease_remedies FOR SELECT USING (true);

CREATE POLICY "Admins can manage disease remedies"
  ON public.disease_remedies FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ============================================================
-- ACTIVITY LOG
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_activity_log_created ON public.activity_log(created_at DESC);

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view activity log"
  ON public.activity_log FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "System can insert activity log"
  ON public.activity_log FOR INSERT WITH CHECK (true);

-- ============================================================
-- SITE SETTINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Settings are viewable by admins"
  ON public.site_settings FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can manage settings"
  ON public.site_settings FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Default settings
INSERT INTO public.site_settings (key, value) VALUES
  ('site_name', 'HerbalWisdom'),
  ('site_tagline', 'Nature''s Wisdom for Your Wellbeing'),
  ('contact_email', ''),
  ('contact_phone', ''),
  ('contact_address', ''),
  ('currency', 'USD'),
  ('timezone', 'UTC')
ON CONFLICT (key) DO NOTHING;

-- ============================================================
-- NEWSLETTER SUBSCRIBERS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view subscribers"
  ON public.newsletter_subscribers FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Anyone can subscribe"
  ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);

-- ============================================================
-- SEED DATA
-- ============================================================
-- Remedies
INSERT INTO public.remedies (name, slug, scientific_name, description, preparation, usage_instructions, dosage, duration, safety_precautions, ingredients, category, is_visible, is_featured) VALUES
(
  'Echinacea',
  'echinacea',
  'Echinacea purpurea',
  'Echinacea purpurea is a flowering plant in the sunflower family that is native to North America. It is one of the most popular herbs worldwide, traditionally used by Indigenous peoples of the Great Plains for various ailments. Today, it is best known as an over-the-counter herbal remedy for the common cold or flu.',
  '1. Gather Ingredients: 1 teaspoon of dried Echinacea root or leaves (or 2 teaspoons fresh), and 1 cup of boiling water.\n2. Steep: Pour boiling water over the herb. Cover and steep for 10-15 minutes to extract the beneficial compounds.\n3. Strain & Serve: Strain the tea into a cup. You may add honey or lemon to taste. Drink warm.',
  'Drink 1 cup of tea, up to 3 times daily. For tinctures, follow the manufacturer''s label, typically 2-3ml three times a day.',
  '1 cup of tea, up to 3 times daily',
  '1-2 weeks at the onset of symptoms',
  ARRAY['Consult a physician if you are pregnant or breastfeeding before use.', 'May cause allergic reactions in people sensitive to ragweed, marigolds, or daisies.', 'Do not use if you have an autoimmune disorder (e.g., lupus, rheumatoid arthritis).'],
  ARRAY['Dried Echinacea root or leaves', 'Boiling water', 'Honey (optional)', 'Lemon (optional)'],
  'Immunity',
  true,
  true
),
(
  'Ginger Root',
  'ginger-root',
  'Zingiber officinale',
  'A powerful root that soothes digestion, reduces nausea, and fights inflammation throughout the body.',
  'Peel and slice fresh ginger root. Steep in boiling water for 10 minutes.',
  'Drink as tea up to 3 times daily. Can also be added to meals.',
  '1-2 cups daily',
  'Can be used regularly',
  ARRAY['May interact with blood-thinning medications.', 'Excessive consumption may cause heartburn.'],
  ARRAY['Fresh ginger root', 'Water'],
  'Digestive',
  true,
  true
),
(
  'Lavender',
  'lavender',
  'Lavandula angustifolia',
  'Known for its calming fragrance, lavender helps reduce stress, anxiety, and promotes better sleep quality.',
  'Add 1-2 teaspoons of dried lavender flowers to a cup of hot water. Steep for 5-10 minutes.',
  'Drink before bedtime for relaxation. Can also be used as aromatherapy.',
  '1 cup before bed',
  'Safe for regular use',
  ARRAY['May cause drowsiness.', 'Avoid during pregnancy in large amounts.'],
  ARRAY['Dried lavender flowers', 'Hot water'],
  'Stress Relief',
  true,
  true
);

-- Diseases
INSERT INTO public.diseases (name, slug, description, detailed_description, symptoms, category, is_visible, is_featured) VALUES
(
  'Gingivitis',
  'gingivitis',
  'A common and mild form of gum disease that causes irritation, redness and swelling.',
  'Gingivitis is a common and mild form of gum disease (periodontal disease) that causes irritation, redness and swelling (inflammation) of your gingiva, the part of your gum around the base of your teeth. It''s important to take gingivitis seriously and treat it promptly. Gingivitis can lead to much more serious gum disease called periodontitis and tooth loss.\nThe most common cause of gingivitis is poor oral hygiene. Good oral health habits, such as brushing at least twice a day, flossing daily and getting regular dental checkups, can help prevent and reverse gingivitis.',
  ARRAY['Swollen or puffy gums', 'Dark red gums', 'Gums that bleed easily when you brush or floss', 'Bad breath', 'Receding gums', 'Tender gums'],
  'Oral Health',
  true,
  false
),
(
  'Common Cold',
  'common-cold',
  'A viral infection of the upper respiratory tract affecting the nose and throat.',
  'The common cold is a viral infection of your nose and throat (upper respiratory tract). Many types of viruses can cause a common cold. Most people recover within 7-10 days.',
  ARRAY['Runny nose', 'Sore throat', 'Cough', 'Congestion', 'Sneezing', 'Low-grade fever', 'Mild body aches'],
  'Respiratory',
  true,
  true
),
(
  'Influenza',
  'influenza',
  'A viral infection that attacks your respiratory system.',
  'Influenza is a viral infection that attacks your respiratory system — your nose, throat and lungs. Influenza is commonly called the flu.',
  ARRAY['Fever', 'Chills', 'Muscle aches', 'Headache', 'Fatigue', 'Cough', 'Sore throat'],
  'Respiratory',
  true,
  false
);

-- Link diseases to remedies
INSERT INTO public.disease_remedies (disease_id, remedy_id, effectiveness) VALUES
(
  (SELECT id FROM public.diseases WHERE slug = 'common-cold'),
  (SELECT id FROM public.remedies WHERE slug = 'echinacea'),
  'Effective for reducing duration'
),
(
  (SELECT id FROM public.diseases WHERE slug = 'influenza'),
  (SELECT id FROM public.remedies WHERE slug = 'echinacea'),
  'May reduce severity of symptoms'
),
(
  (SELECT id FROM public.diseases WHERE slug = 'gingivitis'),
  (SELECT id FROM public.remedies WHERE slug = 'ginger-root'),
  'Anti-inflammatory properties help reduce gum swelling'
);

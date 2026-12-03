-- Anniversary website schema

-- Locations visited (must be created first for FK reference)
CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  lat DECIMAL(10,8) NOT NULL,
  lng DECIMAL(11,8) NOT NULL,
  date_visited DATE,
  memory TEXT,
  photo_count INT DEFAULT 0
);

-- Photo album
CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  caption TEXT,
  location_id UUID REFERENCES locations(id),
  created_at TIMESTAMP DEFAULT NOW(),
  display_order INT DEFAULT 0
);

-- Romantic letter (envelope)
CREATE TABLE IF NOT EXISTS letter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  is_opened BOOLEAN DEFAULT FALSE,
  opened_at TIMESTAMP
);

-- Coupons
CREATE TABLE IF NOT EXISTS coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('dinner', 'massage', 'breakfast', 'ice_skating')),
  title TEXT NOT NULL,
  description TEXT,
  is_selected BOOLEAN DEFAULT FALSE,
  selected_at TIMESTAMP,
  expires_at DATE
);

-- Wheel of fortune spins
CREATE TABLE IF NOT EXISTS wheel_spins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  result TEXT NOT NULL,
  spun_at TIMESTAMP DEFAULT NOW(),
  user_agent TEXT
);

-- Enable RLS
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE letter ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheel_spins ENABLE ROW LEVEL SECURITY;

-- Public read policies (no auth needed, PIN protected at app level)
DROP POLICY IF EXISTS "Public read" ON photos;
CREATE POLICY "Public read" ON photos FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read" ON locations;
CREATE POLICY "Public read" ON locations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read" ON letter;
CREATE POLICY "Public read" ON letter FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read" ON coupons;
CREATE POLICY "Public read" ON coupons FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read" ON wheel_spins;
CREATE POLICY "Public read" ON wheel_spins FOR SELECT USING (true);

-- Insert default letter
INSERT INTO letter (id, content) VALUES
('00000000-0000-0000-0000-000000000001', 'Aşkım, 1 yıl... her günü seninle bir hazine. Seni seviyorum.')
ON CONFLICT (id) DO NOTHING;

-- Insert default coupons
INSERT INTO coupons (type, title, description, expires_at) VALUES
('dinner', 'Romantik Akşam Yemeği', 'Sevdiğin restoranda özel bir akşam', CURRENT_DATE + INTERVAL '30 days'),
('massage', 'Masaj Hediye Çeki', 'Birlikte rahatlama zamanı', CURRENT_DATE + INTERVAL '30 days'),
('breakfast', 'Özel Kahvaltı', 'Yatak odasında sürpriz kahvaltı', CURRENT_DATE + INTERVAL '30 days'),
('ice_skating', 'Buz Pateni Tarihi', 'Soğuk günler için sıcak anılar', CURRENT_DATE + INTERVAL '30 days')
ON CONFLICT DO NOTHING;

-- Recipe Database Schema for Supabase (PostgreSQL)

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id BIGSERIAL PRIMARY KEY,
  cuisine VARCHAR(255),
  title VARCHAR(500) NOT NULL,
  rating REAL,
  prep_time INTEGER,
  cook_time INTEGER,
  total_time INTEGER,
  description TEXT,
  nutrients JSONB,
  serves VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_recipes_rating ON recipes(rating DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes(cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_title ON recipes USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS idx_recipes_nutrients ON recipes USING gin(nutrients);
CREATE INDEX IF NOT EXISTS idx_recipes_total_time ON recipes(total_time);

-- Enable Row Level Security (RLS)
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON recipes
  FOR SELECT
  USING (true);

-- Optional: Create policy to allow authenticated insert (for seeding)
CREATE POLICY "Allow authenticated insert" ON recipes
  FOR INSERT
  WITH CHECK (true);

-- Optional: Create policy to allow authenticated update
CREATE POLICY "Allow authenticated update" ON recipes
  FOR UPDATE
  USING (true);

-- Optional: Create policy to allow authenticated delete
CREATE POLICY "Allow authenticated delete" ON recipes
  FOR DELETE
  USING (true);

-- Comments for documentation
COMMENT ON TABLE recipes IS 'Stores recipe information with nutrients in JSONB format';
COMMENT ON COLUMN recipes.nutrients IS 'JSONB field storing nutrition information (calories, carbs, protein, etc.)';
COMMENT ON COLUMN recipes.rating IS 'Recipe rating (0-5 scale), NULL if not rated';


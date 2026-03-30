-- E-BAMS Student Survey Responses Table
CREATE TABLE IF NOT EXISTS survey_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Student Profile
  school TEXT NOT NULL,
  level TEXT NOT NULL,
  course TEXT NOT NULL,
  
  -- Academic Challenges (stored as JSON array)
  challenges TEXT[] NOT NULL,
  
  -- Deep Insight Question
  biggest_struggle TEXT NOT NULL,
  
  -- Current Solutions
  current_solutions TEXT NOT NULL,
  
  -- Willingness to Pay
  willing_to_pay BOOLEAN NOT NULL,
  price_range TEXT,
  
  -- Contact (Optional)
  email TEXT,
  whatsapp TEXT
);

-- Enable RLS but allow anonymous inserts for survey submissions
ALTER TABLE survey_responses ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (anonymous survey submissions)
CREATE POLICY "Allow anonymous inserts" ON survey_responses 
  FOR INSERT 
  WITH CHECK (true);

-- Only allow authenticated admin to read all responses (for analytics)
-- For now, we'll create a simple read policy
CREATE POLICY "Allow public read for analytics" ON survey_responses 
  FOR SELECT 
  USING (true);

-- Create index for analytics queries
CREATE INDEX idx_survey_responses_created_at ON survey_responses(created_at DESC);
CREATE INDEX idx_survey_responses_level ON survey_responses(level);
CREATE INDEX idx_survey_responses_willing_to_pay ON survey_responses(willing_to_pay);

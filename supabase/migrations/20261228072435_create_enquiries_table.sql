/*
# Create enquiries table for Oxycool Water website

1. New Tables
- `enquiries` — stores customer enquiries submitted through the website contact form
  - `id` (uuid, primary key)
  - `name` (text, not null) — customer name
  - `phone` (text, not null) — mobile number
  - `email` (text, nullable) — email address
  - `requirement` (text, not null) — type of requirement (retail, wholesale, commercial, other)
  - `message` (text, nullable) — free-form message
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `enquiries`.
- Grant INSERT to anon + authenticated so the public enquiry form can submit.
- Allow anyone (no sign-in on this site) to insert enquiries, but nobody can read,
  update or delete them through the public API — enquiries stay private to the business.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  requirement text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_submit_enquiry" ON enquiries;
CREATE POLICY "anyone_can_submit_enquiry"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
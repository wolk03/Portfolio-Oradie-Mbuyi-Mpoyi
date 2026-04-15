/*
  # Create contact_messages table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text, sender full name)
      - `email` (text, sender email)
      - `subject` (text, message subject)
      - `message` (text, message body)
      - `created_at` (timestamptz, auto timestamp)
      - `read` (boolean, whether message has been read, default false)

  2. Security
    - Enable RLS on `contact_messages` table
    - Allow anyone (anon) to INSERT new messages (public contact form)
    - No SELECT policy for public (only authenticated users/admin can read)
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact message"
  ON contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Add email column to users table
ALTER TABLE users ADD COLUMN email TEXT UNIQUE NOT NULL DEFAULT '';

-- Update default email to allow for existing rows without email
ALTER TABLE users ALTER COLUMN email DROP DEFAULT;

-- Create index for email search
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

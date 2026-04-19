-- Add Google OAuth fields to Users table
ALTER TABLE Users ADD COLUMN googleId VARCHAR(255) NULL;
ALTER TABLE Users ADD COLUMN profilePicture TEXT NULL;

-- Add Microsoft OAuth field to Users table
ALTER TABLE Users ADD COLUMN microsoftId VARCHAR(255) NULL;

-- Add indexes for faster lookups
CREATE INDEX idx_users_google_id ON Users(googleId);
CREATE INDEX idx_users_microsoft_id ON Users(microsoftId);

ALTER TABLE campaigns
  ADD COLUMN archived_at timestamptz,
  ADD COLUMN archived_club_name text,
  ADD CONSTRAINT archived_campaign_state CHECK (
    (archived_at IS NULL AND archived_club_name IS NULL) OR
    (archived_at IS NOT NULL AND archived_club_name IS NOT NULL
     AND NOT is_current AND applications_closed AND status = 'published')
  );

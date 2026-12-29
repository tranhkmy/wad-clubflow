ALTER TABLE campaigns
  ADD COLUMN cancelled boolean NOT NULL DEFAULT false,
  DROP CONSTRAINT archived_campaign_state,
  ADD CONSTRAINT archived_campaign_state CHECK (
    (archived_at IS NULL AND archived_club_name IS NULL AND NOT cancelled) OR
    (archived_at IS NOT NULL AND archived_club_name IS NOT NULL
     AND NOT is_current AND applications_closed AND (cancelled OR status = 'published'))
  );

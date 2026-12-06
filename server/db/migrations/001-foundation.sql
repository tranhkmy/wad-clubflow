-- ClubFlow foundation migration. Run inside the selected schema/transaction.
CREATE TABLE clubs (
  id text PRIMARY KEY,
  name text NOT NULL
);
CREATE TABLE users (
  id text PRIMARY KEY,
  club_id text NOT NULL REFERENCES clubs(id),
  name text NOT NULL,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  role text NOT NULL CHECK (role IN ('executive','applicant','interviewer')),
  password_hash text NOT NULL,
  UNIQUE (id, role),
  UNIQUE (club_id, id)
);
CREATE TABLE campaigns (
  id text PRIMARY KEY,
  club_id text NOT NULL REFERENCES clubs(id),
  name text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  instructions text NOT NULL DEFAULT '',
  opens_at timestamptz,
  closes_at timestamptz,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  is_current boolean NOT NULL DEFAULT false,
  applications_closed boolean NOT NULL DEFAULT false,
  UNIQUE (id, club_id),
  CHECK (opens_at IS NULL OR closes_at IS NULL OR opens_at < closes_at)
);
CREATE UNIQUE INDEX one_current_campaign_per_club ON campaigns (club_id) WHERE is_current;
CREATE TABLE departments (
  id text PRIMARY KEY,
  campaign_id text NOT NULL REFERENCES campaigns(id),
  name text NOT NULL DEFAULT '',
  UNIQUE (campaign_id, id)
);
CREATE TABLE positions (
  id text PRIMARY KEY,
  campaign_id text NOT NULL REFERENCES campaigns(id),
  department_id text NOT NULL,
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  requirements text NOT NULL DEFAULT '',
  quota integer CHECK (quota > 0),
  UNIQUE (campaign_id, id),
  FOREIGN KEY (campaign_id, department_id) REFERENCES departments(campaign_id, id)
);
CREATE TABLE interview_setups (
  campaign_id text PRIMARY KEY REFERENCES campaigns(id),
  interview_date date,
  window_start time,
  window_end time,
  slot_duration_minutes integer CHECK (slot_duration_minutes IN (15,20,30)),
  CHECK (window_start IS NULL OR window_end IS NULL OR window_start < window_end)
);
CREATE TABLE slots (
  id text NOT NULL,
  campaign_id text NOT NULL REFERENCES interview_setups(campaign_id),
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  PRIMARY KEY (campaign_id, id),
  CHECK (starts_at < ends_at),
  UNIQUE (campaign_id, starts_at)
);
CREATE TABLE rooms (
  id text PRIMARY KEY,
  club_id text NOT NULL REFERENCES clubs(id),
  name text NOT NULL,
  UNIQUE (club_id, id)
);
CREATE TABLE selected_rooms (
  campaign_id text NOT NULL,
  club_id text NOT NULL,
  room_id text NOT NULL,
  PRIMARY KEY (campaign_id, room_id),
  FOREIGN KEY (campaign_id, club_id) REFERENCES campaigns(id, club_id),
  FOREIGN KEY (club_id, room_id) REFERENCES rooms(club_id, id)
);
CREATE TABLE room_availability (
  campaign_id text NOT NULL,
  club_id text NOT NULL,
  room_id text NOT NULL,
  slot_id text NOT NULL,
  PRIMARY KEY (campaign_id, room_id, slot_id),
  FOREIGN KEY (campaign_id, club_id) REFERENCES campaigns(id, club_id),
  FOREIGN KEY (club_id, room_id) REFERENCES rooms(club_id, id),
  FOREIGN KEY (campaign_id, slot_id) REFERENCES slots(campaign_id, id)
);
CREATE TABLE interviewer_positions (
  campaign_id text NOT NULL,
  club_id text NOT NULL,
  interviewer_id text NOT NULL,
  interviewer_role text NOT NULL DEFAULT 'interviewer' CHECK (interviewer_role = 'interviewer'),
  position_id text NOT NULL,
  PRIMARY KEY (campaign_id, interviewer_id, position_id),
  FOREIGN KEY (campaign_id, club_id) REFERENCES campaigns(id, club_id),
  FOREIGN KEY (club_id, interviewer_id) REFERENCES users(club_id, id),
  FOREIGN KEY (interviewer_id, interviewer_role) REFERENCES users(id, role),
  FOREIGN KEY (campaign_id, position_id) REFERENCES positions(campaign_id, id)
);
CREATE TABLE interviewer_availability (
  campaign_id text NOT NULL,
  club_id text NOT NULL,
  interviewer_id text NOT NULL,
  interviewer_role text NOT NULL DEFAULT 'interviewer' CHECK (interviewer_role = 'interviewer'),
  slot_id text NOT NULL,
  PRIMARY KEY (campaign_id, interviewer_id, slot_id),
  FOREIGN KEY (campaign_id, club_id) REFERENCES campaigns(id, club_id),
  FOREIGN KEY (club_id, interviewer_id) REFERENCES users(club_id, id),
  FOREIGN KEY (interviewer_id, interviewer_role) REFERENCES users(id, role),
  FOREIGN KEY (campaign_id, slot_id) REFERENCES slots(campaign_id, id)
);
CREATE TABLE applications (
  id text PRIMARY KEY,
  campaign_id text NOT NULL REFERENCES campaigns(id),
  applicant_id text NOT NULL,
  applicant_role text NOT NULL DEFAULT 'applicant' CHECK (applicant_role = 'applicant'),
  position_id text NOT NULL,
  full_name text NOT NULL,
  student_id text NOT NULL,
  email text NOT NULL,
  motivation text NOT NULL,
  submitted_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','shortlisted','rejected')),
  reviewer_notes text DEFAULT '',
  UNIQUE (campaign_id, applicant_id, position_id),
  UNIQUE (campaign_id, id),
  UNIQUE (campaign_id, id, applicant_id),
  FOREIGN KEY (applicant_id, applicant_role) REFERENCES users(id, role),
  FOREIGN KEY (campaign_id, position_id) REFERENCES positions(campaign_id, id)
);
CREATE TABLE application_availability (
  campaign_id text NOT NULL,
  application_id text NOT NULL,
  slot_id text NOT NULL,
  PRIMARY KEY (application_id, slot_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications(campaign_id, id),
  FOREIGN KEY (campaign_id, slot_id) REFERENCES slots(campaign_id, id)
);
CREATE TABLE cvs (
  id text PRIMARY KEY,
  application_id text NOT NULL UNIQUE REFERENCES applications(id),
  file_name text NOT NULL,
  mime_type text NOT NULL CHECK (mime_type = 'application/pdf'),
  size_bytes integer NOT NULL CHECK (size_bytes BETWEEN 1 AND 5242880),
  storage_key text NOT NULL UNIQUE CHECK (
    storage_key ~ '^[a-zA-Z0-9/_-]+[.]pdf$'
    AND storage_key !~ '^/' AND storage_key !~ '(^|/)[.][.](/|$)'
  )
);
CREATE TABLE schedules (
  campaign_id text PRIMARY KEY REFERENCES campaigns(id),
  state text NOT NULL DEFAULT 'draft' CHECK (state IN ('draft','confirmed')),
  confirmed_at timestamptz,
  CHECK ((state = 'confirmed') = (confirmed_at IS NOT NULL))
);
CREATE TABLE schedule_assignments (
  campaign_id text NOT NULL REFERENCES schedules(campaign_id),
  application_id text NOT NULL,
  interviewer_id text,
  interviewer_role text NOT NULL DEFAULT 'interviewer' CHECK (interviewer_role = 'interviewer'),
  room_id text,
  slot_id text,
  reason text,
  PRIMARY KEY (campaign_id, application_id),
  UNIQUE (campaign_id, application_id, interviewer_id, room_id, slot_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications(campaign_id, id),
  FOREIGN KEY (interviewer_id, interviewer_role) REFERENCES users(id, role),
  FOREIGN KEY (campaign_id, room_id) REFERENCES selected_rooms(campaign_id, room_id),
  FOREIGN KEY (campaign_id, slot_id) REFERENCES slots(campaign_id, id),
  CHECK (num_nonnulls(interviewer_id, room_id, slot_id) IN (0,3))
);
-- Deliberately no overlap exclusion on draft assignments. API checks explain conflicts.
CREATE TABLE interviews (
  id text PRIMARY KEY,
  campaign_id text NOT NULL,
  application_id text NOT NULL UNIQUE,
  interviewer_id text NOT NULL,
  room_id text NOT NULL,
  slot_id text NOT NULL,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  UNIQUE (id, interviewer_id),
  UNIQUE (campaign_id, id),
  FOREIGN KEY (campaign_id, application_id, interviewer_id, room_id, slot_id)
    REFERENCES schedule_assignments(campaign_id, application_id, interviewer_id, room_id, slot_id),
  CHECK (starts_at < ends_at)
);
CREATE TABLE assessments (
  id text PRIMARY KEY,
  interview_id text NOT NULL UNIQUE,
  interviewer_id text NOT NULL,
  notes text NOT NULL CHECK (length(btrim(notes)) BETWEEN 1 AND 1000),
  recommendation text NOT NULL CHECK (recommendation IN ('pass','fail')),
  submitted_at timestamptz NOT NULL,
  FOREIGN KEY (interview_id, interviewer_id) REFERENCES interviews(id, interviewer_id)
);
CREATE TABLE result_decisions (
  application_id text PRIMARY KEY,
  campaign_id text NOT NULL,
  decision text NOT NULL CHECK (decision IN ('pass','fail')),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications(campaign_id, id)
);
CREATE TABLE result_publications (
  campaign_id text PRIMARY KEY REFERENCES campaigns(id),
  published_at timestamptz NOT NULL
);
CREATE TABLE notifications (
  id text PRIMARY KEY,
  campaign_id text NOT NULL REFERENCES result_publications(campaign_id),
  application_id text NOT NULL UNIQUE,
  recipient_id text NOT NULL,
  kind text NOT NULL DEFAULT 'application_result' CHECK (kind = 'application_result'),
  message text NOT NULL,
  created_at timestamptz NOT NULL,
  FOREIGN KEY (campaign_id, application_id, recipient_id) REFERENCES applications(campaign_id, id, applicant_id)
);
CREATE TABLE workflow_state (
  campaign_id text PRIMARY KEY REFERENCES campaigns(id),
  current_at timestamptz NOT NULL,
  phase text NOT NULL DEFAULT 'open' CHECK (phase IN ('open','closed','interviews_complete','results_published'))
);
CREATE TABLE id_counters (
  name text PRIMARY KEY,
  next_value integer NOT NULL CHECK (next_value > 0)
);

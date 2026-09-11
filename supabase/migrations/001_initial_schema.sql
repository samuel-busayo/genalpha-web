-- ============================================================
-- GenAlpha Online Class — Initial Database Schema
-- Migration: 001_initial_schema.sql
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================

create type public.user_role as enum (
  'ADMIN',
  'INSTRUCTOR',
  'PARENT',
  'LEARNER',
  'INDIVIDUAL'
);

create type public.course_status as enum (
  'DRAFT',
  'PUBLISHED',
  'COMING_SOON',
  'ARCHIVED'
);

create type public.prerequisite_type as enum (
  'NONE',
  'RECOMMENDED',
  'REQUIRED'
);

create type public.course_difficulty as enum (
  'BEGINNER',
  'INTERMEDIATE',
  'ADVANCED'
);

create type public.application_status as enum (
  'SUBMITTED',
  'UNDER_REVIEW',
  'NEEDS_INFORMATION',
  'INSTRUCTOR_MATCHING',
  'INSTRUCTOR_ASSIGNED',
  'KYI_PENDING',
  'KYI_COMPLETED',
  'AWAITING_CONFIRMATION',
  'PAYMENT_PENDING',
  'ENROLLED',
  'REJECTED',
  'CANCELLED'
);

create type public.enrollment_status as enum (
  'ACTIVE',
  'PAUSED',
  'COMPLETED',
  'CANCELLED'
);

create type public.session_status as enum (
  'SCHEDULED',
  'COMPLETED',
  'CANCELLED',
  'RESCHEDULED',
  'NO_SHOW'
);

create type public.attendance_status as enum (
  'PRESENT',
  'LATE',
  'ABSENT',
  'EXCUSED'
);

create type public.assignment_status as enum (
  'PENDING',
  'SUBMITTED',
  'REVIEWED',
  'RESUBMISSION_REQUIRED',
  'COMPLETED'
);

create type public.submission_type as enum (
  'TEXT',
  'FILE',
  'LINK',
  'IMAGE'
);

create type public.kyi_status as enum (
  'NOT_SCHEDULED',
  'SCHEDULED',
  'COMPLETED'
);

create type public.notification_type as enum (
  'APPLICATION_RECEIVED',
  'APPLICATION_APPROVED',
  'INSTRUCTOR_ASSIGNED',
  'KYI_SCHEDULED',
  'KYI_REMINDER',
  'ENROLLMENT_CONFIRMED',
  'CLASS_REMINDER',
  'CLASS_CANCELLED',
  'ASSIGNMENT_CREATED',
  'ASSIGNMENT_SUBMITTED',
  'ASSIGNMENT_REVIEWED',
  'REPORT_AVAILABLE',
  'BADGE_AWARDED',
  'CERTIFICATE_ISSUED',
  'PAYMENT_RECEIVED',
  'PAYMENT_REMINDER',
  'INSTRUCTOR_CHANGE_REQUEST',
  'GENERAL'
);

create type public.payment_status as enum (
  'PENDING',
  'PAID',
  'PARTIAL',
  'OVERDUE',
  'REFUNDED'
);

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================

create table public.profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  role            public.user_role not null default 'INDIVIDUAL',
  first_name      text,
  last_name       text,
  display_name    text,
  avatar_url      text,
  phone           text,
  timezone        text default 'Africa/Lagos', -- IANA identifier
  bio             text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ============================================================
-- PARENT PROFILES
-- ============================================================

create table public.parent_profiles (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null unique references public.profiles(id) on delete cascade,
  occupation      text,
  relationship    text, -- e.g. "Father", "Mother", "Guardian"
  created_at      timestamptz not null default now()
);

-- ============================================================
-- LEARNER PROFILES
-- ============================================================

create table public.learner_profiles (
  id                    uuid primary key default uuid_generate_v4(),
  user_id               uuid references public.profiles(id) on delete cascade,
  parent_id             uuid references public.parent_profiles(id) on delete set null,
  -- For ward learners: user_id may be null; they log in via parent context
  -- For individual learners: user_id = their own profile, parent_id = null
  first_name            text not null,
  last_name             text not null,
  date_of_birth         date,
  gender                text,
  current_school        text,
  education_level       text, -- e.g. "Primary", "JSS", "SSS", "University", "Adult"
  prior_experience      text,
  learning_goal         text,
  timezone              text default 'Africa/Lagos',
  is_individual         boolean not null default false, -- true if learner = account owner
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- ============================================================
-- INSTRUCTOR PROFILES
-- ============================================================

create table public.instructor_profiles (
  id                uuid primary key default uuid_generate_v4(),
  user_id           uuid not null unique references public.profiles(id) on delete cascade,
  headline          text, -- "Frontend Developer & Educator"
  bio               text,
  expertise         text[], -- array of skill tags
  qualifications    text,
  experience_years  integer default 0,
  teaching_style    text,
  max_students      integer default 15,
  is_active         boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Instructor availability windows
create table public.instructor_availability (
  id              uuid primary key default uuid_generate_v4(),
  instructor_id   uuid not null references public.instructor_profiles(id) on delete cascade,
  day_of_week     integer not null check (day_of_week between 0 and 6), -- 0=Sunday, 6=Saturday
  start_time      time not null,
  end_time        time not null,
  timezone        text not null default 'Africa/Lagos',
  is_available    boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ============================================================
-- COURSES
-- ============================================================

create table public.courses (
  id                    uuid primary key default uuid_generate_v4(),
  name                  text not null,
  slug                  text not null unique,
  description           text,
  short_description     text,
  category              text, -- e.g. "Programming", "Design", "Robotics"
  difficulty            public.course_difficulty not null default 'BEGINNER',
  target_age_min        integer, -- minimum age
  target_age_max        integer, -- maximum age (null = no upper limit)
  status                public.course_status not null default 'DRAFT',
  prerequisite_type     public.prerequisite_type not null default 'NONE',
  prerequisite_text     text,
  core_areas            text[],
  practical_project     text,
  extend_if             text,
  thumbnail_url         text,
  price_per_hour_ngn    numeric(10,2), -- Naira price
  price_per_hour_usd    numeric(10,2), -- USD price for international learners
  recommended_hours     integer,
  minimum_hours         integer default 6,
  duration_estimate     text, -- e.g. "2–3 months"
  sessions_per_week     integer default 2,
  session_duration_hrs  numeric(3,1) default 1.5,
  sort_order            integer default 0,
  is_featured           boolean default false,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- Course requirements
create table public.course_requirements (
  id          uuid primary key default uuid_generate_v4(),
  course_id   uuid not null references public.courses(id) on delete cascade,
  requirement text not null,
  is_optional boolean not null default false,
  sort_order  integer default 0
);

-- Learning outcomes
create table public.course_outcomes (
  id          uuid primary key default uuid_generate_v4(),
  course_id   uuid not null references public.courses(id) on delete cascade,
  outcome     text not null,
  sort_order  integer default 0
);

-- Modules
create table public.course_modules (
  id          uuid primary key default uuid_generate_v4(),
  course_id   uuid not null references public.courses(id) on delete cascade,
  title       text not null,
  description text,
  sort_order  integer not null default 0
);

-- Lessons
create table public.course_lessons (
  id          uuid primary key default uuid_generate_v4(),
  module_id   uuid not null references public.course_modules(id) on delete cascade,
  title       text not null,
  description text,
  sort_order  integer not null default 0,
  duration_mins integer -- estimated duration
);

-- Instructor <-> Course mapping
create table public.instructor_courses (
  id              uuid primary key default uuid_generate_v4(),
  instructor_id   uuid not null references public.instructor_profiles(id) on delete cascade,
  course_id       uuid not null references public.courses(id) on delete cascade,
  unique (instructor_id, course_id)
);

-- ============================================================
-- APPLICATIONS
-- ============================================================

create table public.applications (
  id                uuid primary key default uuid_generate_v4(),
  -- who submitted
  applicant_user_id uuid not null references public.profiles(id),
  -- who will learn
  learner_id        uuid not null references public.learner_profiles(id),
  -- course details
  course_id         uuid not null references public.courses(id),
  difficulty        public.course_difficulty not null default 'BEGINNER',
  -- status lifecycle
  status            public.application_status not null default 'SUBMITTED',
  -- admin notes
  admin_notes       text,
  rejection_reason  text,
  -- preferred currency
  preferred_currency text not null default 'NGN', -- 'NGN' or 'USD'
  -- timestamps
  submitted_at      timestamptz not null default now(),
  reviewed_at       timestamptz,
  enrolled_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Schedule preferences per application
create table public.application_schedule_preferences (
  id              uuid primary key default uuid_generate_v4(),
  application_id  uuid not null references public.applications(id) on delete cascade,
  preference_rank integer not null default 1, -- 1 = first choice, 2 = second, etc.
  timezone        text not null, -- IANA timezone e.g. 'Africa/Lagos'
  day_of_week     integer not null check (day_of_week between 0 and 6),
  start_time      time not null,
  end_time        time not null
);

-- ============================================================
-- INSTRUCTOR ASSIGNMENTS & KYI
-- ============================================================

create table public.instructor_assignments (
  id              uuid primary key default uuid_generate_v4(),
  application_id  uuid not null references public.applications(id) on delete cascade,
  instructor_id   uuid not null references public.instructor_profiles(id),
  assigned_by     uuid references public.profiles(id), -- admin who assigned
  assigned_at     timestamptz not null default now(),
  is_current      boolean not null default true -- only one active at a time
);

create table public.kyi_sessions (
  id                  uuid primary key default uuid_generate_v4(),
  application_id      uuid not null references public.applications(id) on delete cascade,
  instructor_id       uuid not null references public.instructor_profiles(id),
  status              public.kyi_status not null default 'NOT_SCHEDULED',
  scheduled_at        timestamptz,
  completed_at        timestamptz,
  meeting_link        text,
  learner_accepted    boolean, -- null = not yet decided
  change_requested    boolean not null default false,
  change_reason       text,
  created_at          timestamptz not null default now()
);

-- ============================================================
-- ENROLLMENTS
-- ============================================================

create table public.enrollments (
  id                  uuid primary key default uuid_generate_v4(),
  application_id      uuid not null unique references public.applications(id),
  learner_id          uuid not null references public.learner_profiles(id),
  course_id           uuid not null references public.courses(id),
  instructor_id       uuid not null references public.instructor_profiles(id),
  status              public.enrollment_status not null default 'ACTIVE',
  start_date          date not null,
  expected_end_date   date,
  hours_purchased     numeric(6,1) not null default 0,
  hours_consumed      numeric(6,1) not null default 0,
  price_per_hour_ngn  numeric(10,2),
  price_per_hour_usd  numeric(10,2),
  preferred_currency  text not null default 'NGN',
  payment_status      public.payment_status not null default 'PENDING',
  schedule_day        integer, -- confirmed day_of_week
  schedule_time       time,    -- confirmed start time
  schedule_timezone   text default 'Africa/Lagos',
  notes               text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ============================================================
-- CLASS SESSIONS
-- ============================================================

create table public.class_sessions (
  id              uuid primary key default uuid_generate_v4(),
  enrollment_id   uuid not null references public.enrollments(id) on delete cascade,
  session_number  integer not null default 1,
  scheduled_at    timestamptz not null,
  duration_hrs    numeric(3,1) not null default 1.5,
  meeting_link    text,
  status          public.session_status not null default 'SCHEDULED',
  completed_at    timestamptz,
  cancellation_reason text,
  instructor_notes text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Attendance
create table public.attendance (
  id              uuid primary key default uuid_generate_v4(),
  session_id      uuid not null references public.class_sessions(id) on delete cascade,
  learner_id      uuid not null references public.learner_profiles(id),
  status          public.attendance_status not null default 'ABSENT',
  marked_at       timestamptz,
  instructor_note text,
  unique (session_id, learner_id)
);

-- Session reports (instructor submits after each class)
create table public.session_reports (
  id                      uuid primary key default uuid_generate_v4(),
  session_id              uuid not null unique references public.class_sessions(id) on delete cascade,
  instructor_id           uuid not null references public.instructor_profiles(id),
  topics_covered          text,
  activities_completed    text,
  student_participation   text,
  understanding_level     integer check (understanding_level between 1 and 5),
  areas_for_improvement   text,
  homework                text,
  instructor_notes        text,
  submitted_at            timestamptz not null default now()
);

-- ============================================================
-- ASSIGNMENTS
-- ============================================================

create table public.assignments (
  id              uuid primary key default uuid_generate_v4(),
  enrollment_id   uuid not null references public.enrollments(id) on delete cascade,
  instructor_id   uuid not null references public.instructor_profiles(id),
  course_id       uuid not null references public.courses(id),
  module_id       uuid references public.course_modules(id),
  title           text not null,
  description     text,
  instructions    text,
  submission_type public.submission_type not null default 'TEXT',
  resource_url    text, -- attachment/resource link
  due_at          timestamptz,
  max_score       integer default 100,
  created_at      timestamptz not null default now()
);

create table public.assignment_submissions (
  id              uuid primary key default uuid_generate_v4(),
  assignment_id   uuid not null references public.assignments(id) on delete cascade,
  learner_id      uuid not null references public.learner_profiles(id),
  content         text, -- text submission or link
  file_url        text, -- file/image upload
  status          public.assignment_status not null default 'SUBMITTED',
  score           integer,
  feedback        text,
  submitted_at    timestamptz not null default now(),
  reviewed_at     timestamptz,
  unique (assignment_id, learner_id)
);

-- ============================================================
-- PROGRESS
-- ============================================================

create table public.learner_progress (
  id                    uuid primary key default uuid_generate_v4(),
  enrollment_id         uuid not null unique references public.enrollments(id) on delete cascade,
  learner_id            uuid not null references public.learner_profiles(id),
  modules_completed     integer not null default 0,
  total_modules         integer not null default 0,
  assignments_submitted integer not null default 0,
  assignments_total     integer not null default 0,
  classes_attended      integer not null default 0,
  classes_total         integer not null default 0,
  overall_score         numeric(5,2), -- computed average score
  progress_percent      numeric(5,2) not null default 0,
  updated_at            timestamptz not null default now()
);

-- Weekly reports
create table public.weekly_reports (
  id                  uuid primary key default uuid_generate_v4(),
  enrollment_id       uuid not null references public.enrollments(id) on delete cascade,
  week_number         integer not null,
  week_start_date     date not null,
  topics_covered      text,
  attendance_count    integer not null default 0,
  classes_this_week   integer not null default 0,
  performance_rating  integer check (performance_rating between 1 and 5),
  assignment_status   text,
  instructor_feedback text,
  next_week_plan      text,
  generated_at        timestamptz not null default now(),
  unique (enrollment_id, week_number)
);

-- ============================================================
-- BADGES
-- ============================================================

create table public.badges (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  description text,
  icon        text, -- emoji or icon identifier
  criteria    text, -- description of how to earn it
  is_active   boolean not null default true,
  sort_order  integer default 0
);

create table public.learner_badges (
  id          uuid primary key default uuid_generate_v4(),
  learner_id  uuid not null references public.learner_profiles(id) on delete cascade,
  badge_id    uuid not null references public.badges(id) on delete cascade,
  awarded_at  timestamptz not null default now(),
  awarded_by  uuid references public.profiles(id), -- instructor or admin
  note        text,
  unique (learner_id, badge_id)
);

-- ============================================================
-- CERTIFICATES
-- ============================================================

create table public.certificates (
  id              uuid primary key default uuid_generate_v4(),
  enrollment_id   uuid not null unique references public.enrollments(id) on delete cascade,
  learner_id      uuid not null references public.learner_profiles(id),
  course_id       uuid not null references public.courses(id),
  instructor_id   uuid not null references public.instructor_profiles(id),
  certificate_number text not null unique, -- e.g. GA-2026-000123
  learner_name    text not null,
  course_name     text not null,
  difficulty      text not null,
  completed_at    date not null,
  issued_at       timestamptz not null default now(),
  file_url        text, -- generated PDF URL
  is_revoked      boolean not null default false,
  created_at      timestamptz not null default now()
);

-- ============================================================
-- PAYMENTS
-- ============================================================

create table public.payments (
  id              uuid primary key default uuid_generate_v4(),
  enrollment_id   uuid not null references public.enrollments(id) on delete cascade,
  payer_user_id   uuid not null references public.profiles(id),
  amount          numeric(12,2) not null,
  currency        text not null default 'NGN',
  hours_purchased numeric(6,1) not null,
  status          public.payment_status not null default 'PENDING',
  payment_method  text, -- e.g. "bank_transfer", "card", "cash"
  reference       text unique,
  notes           text,
  paid_at         timestamptz,
  created_at      timestamptz not null default now()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================

create table public.notifications (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  type        public.notification_type not null default 'GENERAL',
  title       text not null,
  body        text,
  link        text, -- optional in-app link
  is_read     boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- AUDIT LOGS
-- ============================================================

create table public.audit_logs (
  id          uuid primary key default uuid_generate_v4(),
  actor_id    uuid references public.profiles(id), -- who performed the action
  action      text not null, -- e.g. "ASSIGN_INSTRUCTOR", "APPROVE_APPLICATION"
  entity_type text not null, -- e.g. "application", "enrollment"
  entity_id   uuid,
  old_values  jsonb,
  new_values  jsonb,
  ip_address  inet,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- TRIGGERS — updated_at auto-update
-- ============================================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profiles_updated
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger on_learner_profiles_updated
  before update on public.learner_profiles
  for each row execute procedure public.handle_updated_at();

create trigger on_instructor_profiles_updated
  before update on public.instructor_profiles
  for each row execute procedure public.handle_updated_at();

create trigger on_courses_updated
  before update on public.courses
  for each row execute procedure public.handle_updated_at();

create trigger on_applications_updated
  before update on public.applications
  for each row execute procedure public.handle_updated_at();

create trigger on_enrollments_updated
  before update on public.enrollments
  for each row execute procedure public.handle_updated_at();

create trigger on_class_sessions_updated
  before update on public.class_sessions
  for each row execute procedure public.handle_updated_at();

-- ============================================================
-- TRIGGER — auto-create profile on auth.users insert
-- ============================================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, first_name, last_name, display_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name',
    new.raw_user_meta_data ->> 'display_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles                        enable row level security;
alter table public.parent_profiles                 enable row level security;
alter table public.learner_profiles                enable row level security;
alter table public.instructor_profiles             enable row level security;
alter table public.instructor_availability         enable row level security;
alter table public.courses                         enable row level security;
alter table public.course_requirements             enable row level security;
alter table public.course_outcomes                 enable row level security;
alter table public.course_modules                  enable row level security;
alter table public.course_lessons                  enable row level security;
alter table public.instructor_courses              enable row level security;
alter table public.applications                    enable row level security;
alter table public.application_schedule_preferences enable row level security;
alter table public.instructor_assignments          enable row level security;
alter table public.kyi_sessions                    enable row level security;
alter table public.enrollments                     enable row level security;
alter table public.class_sessions                  enable row level security;
alter table public.attendance                      enable row level security;
alter table public.session_reports                 enable row level security;
alter table public.assignments                     enable row level security;
alter table public.assignment_submissions          enable row level security;
alter table public.learner_progress                enable row level security;
alter table public.weekly_reports                  enable row level security;
alter table public.badges                          enable row level security;
alter table public.learner_badges                  enable row level security;
alter table public.certificates                    enable row level security;
alter table public.payments                        enable row level security;
alter table public.notifications                   enable row level security;
alter table public.audit_logs                      enable row level security;

-- Helper: get current user role
create or replace function public.get_my_role()
returns public.user_role as $$
  select role from public.profiles where id = auth.uid()
$$ language sql security definer stable;

-- ============================================================
-- PROFILES RLS
-- ============================================================

-- Users can read their own profile
create policy "profiles: owner read"
  on public.profiles for select
  using (id = auth.uid());

-- Admins can read all profiles
create policy "profiles: admin read all"
  on public.profiles for select
  using (public.get_my_role() = 'ADMIN');

-- Users can update their own profile
create policy "profiles: owner update"
  on public.profiles for update
  using (id = auth.uid());

-- System can insert (via trigger)
create policy "profiles: service insert"
  on public.profiles for insert
  with check (true);

-- ============================================================
-- COURSES RLS (public read for published)
-- ============================================================

create policy "courses: public read published"
  on public.courses for select
  using (status = 'PUBLISHED');

create policy "courses: admin full access"
  on public.courses for all
  using (public.get_my_role() = 'ADMIN');

-- Course sub-tables: public read for published courses
create policy "course_requirements: public read"
  on public.course_requirements for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.status = 'PUBLISHED'
    )
  );

create policy "course_outcomes: public read"
  on public.course_outcomes for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.status = 'PUBLISHED'
    )
  );

create policy "course_modules: public read"
  on public.course_modules for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.status = 'PUBLISHED'
    )
  );

create policy "course_lessons: public read"
  on public.course_lessons for select
  using (
    exists (
      select 1 from public.course_modules m
      join public.courses c on c.id = m.course_id
      where m.id = module_id and c.status = 'PUBLISHED'
    )
  );

-- Admin full access for course sub-tables
create policy "course_requirements: admin"
  on public.course_requirements for all using (public.get_my_role() = 'ADMIN');
create policy "course_outcomes: admin"
  on public.course_outcomes for all using (public.get_my_role() = 'ADMIN');
create policy "course_modules: admin"
  on public.course_modules for all using (public.get_my_role() = 'ADMIN');
create policy "course_lessons: admin"
  on public.course_lessons for all using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- APPLICATIONS RLS
-- ============================================================

-- Applicant can read their own
create policy "applications: applicant read own"
  on public.applications for select
  using (applicant_user_id = auth.uid());

-- Applicant can insert
create policy "applications: applicant insert"
  on public.applications for insert
  with check (applicant_user_id = auth.uid());

-- Admin can read/update all
create policy "applications: admin all"
  on public.applications for all
  using (public.get_my_role() = 'ADMIN');

-- Schedule preferences
create policy "schedule_prefs: applicant read"
  on public.application_schedule_preferences for select
  using (
    exists (
      select 1 from public.applications a
      where a.id = application_id and a.applicant_user_id = auth.uid()
    )
  );

create policy "schedule_prefs: applicant insert"
  on public.application_schedule_preferences for insert
  with check (
    exists (
      select 1 from public.applications a
      where a.id = application_id and a.applicant_user_id = auth.uid()
    )
  );

create policy "schedule_prefs: admin all"
  on public.application_schedule_preferences for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- LEARNER PROFILES RLS
-- ============================================================

-- Parent can read/manage their own wards
create policy "learner_profiles: parent manage wards"
  on public.learner_profiles for all
  using (
    parent_id in (
      select id from public.parent_profiles where user_id = auth.uid()
    )
  );

-- Individual learner can access own
create policy "learner_profiles: individual own"
  on public.learner_profiles for all
  using (user_id = auth.uid() and is_individual = true);

-- Admin full access
create policy "learner_profiles: admin all"
  on public.learner_profiles for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- PARENT PROFILES RLS
-- ============================================================

create policy "parent_profiles: owner"
  on public.parent_profiles for all
  using (user_id = auth.uid());

create policy "parent_profiles: admin all"
  on public.parent_profiles for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- INSTRUCTOR PROFILES RLS
-- ============================================================

-- Instructors manage their own profile
create policy "instructor_profiles: own"
  on public.instructor_profiles for all
  using (user_id = auth.uid());

-- Published instructor profiles are readable (for KYI display)
create policy "instructor_profiles: authenticated read"
  on public.instructor_profiles for select
  using (auth.uid() is not null and is_active = true);

create policy "instructor_profiles: admin all"
  on public.instructor_profiles for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- ENROLLMENTS RLS
-- ============================================================

-- Learner's parent can read enrollment
create policy "enrollments: parent read"
  on public.enrollments for select
  using (
    learner_id in (
      select lp.id from public.learner_profiles lp
      join public.parent_profiles pp on pp.id = lp.parent_id
      where pp.user_id = auth.uid()
    )
  );

-- Individual learner can read own enrollment
create policy "enrollments: individual read"
  on public.enrollments for select
  using (
    learner_id in (
      select id from public.learner_profiles
      where user_id = auth.uid() and is_individual = true
    )
  );

-- Instructor can read assigned enrollments
create policy "enrollments: instructor read assigned"
  on public.enrollments for select
  using (
    instructor_id in (
      select id from public.instructor_profiles where user_id = auth.uid()
    )
  );

create policy "enrollments: admin all"
  on public.enrollments for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- NOTIFICATIONS RLS
-- ============================================================

create policy "notifications: own"
  on public.notifications for all
  using (user_id = auth.uid());

create policy "notifications: admin all"
  on public.notifications for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- BADGES — public read
-- ============================================================

create policy "badges: public read"
  on public.badges for select
  using (is_active = true);

create policy "badges: admin all"
  on public.badges for all
  using (public.get_my_role() = 'ADMIN');

-- Learner badges
create policy "learner_badges: parent read wards"
  on public.learner_badges for select
  using (
    learner_id in (
      select lp.id from public.learner_profiles lp
      join public.parent_profiles pp on pp.id = lp.parent_id
      where pp.user_id = auth.uid()
    )
  );

create policy "learner_badges: individual read own"
  on public.learner_badges for select
  using (
    learner_id in (
      select id from public.learner_profiles
      where user_id = auth.uid() and is_individual = true
    )
  );

create policy "learner_badges: admin all"
  on public.learner_badges for all
  using (public.get_my_role() = 'ADMIN');

create policy "learner_badges: instructor award"
  on public.learner_badges for insert
  with check (public.get_my_role() = 'INSTRUCTOR');

-- ============================================================
-- CERTIFICATES RLS
-- ============================================================

-- Public read by certificate number (for verification page)
create policy "certificates: public read"
  on public.certificates for select
  using (is_revoked = false);

create policy "certificates: admin all"
  on public.certificates for all
  using (public.get_my_role() = 'ADMIN');

-- ============================================================
-- SEED DATA — Badges
-- ============================================================

insert into public.badges (name, description, icon, criteria) values
  ('First Assignment', 'Completed your very first assignment', '🏆', 'Submit first assignment'),
  ('First Project', 'Completed your first major project', '🎯', 'Complete first project'),
  ('Learning Streak', 'Attended 4 consecutive classes without absence', '🔥', '4 consecutive attendance'),
  ('Code Builder', 'Written your first working program', '💻', 'Code milestone achieved'),
  ('Robotics Explorer', 'Completed first robotics challenge', '🤖', 'Robotics module complete'),
  ('Creative Builder', 'Completed a design or creative project', '🎨', 'Creative milestone'),
  ('Problem Solver', 'Solved a challenging problem independently', '🧠', 'Problem solving milestone'),
  ('GenAlpha Graduate', 'Successfully completed a GenAlpha course', '🎓', 'Course completion');

-- ============================================================
-- SEED DATA — Courses
-- ============================================================

insert into public.courses (
  name,
  slug,
  short_description,
  description,
  category,
  difficulty,
  target_age_min,
  status,
  prerequisite_type,
  prerequisite_text,
  thumbnail_url,
  price_per_hour_ngn,
  price_per_hour_usd,
  recommended_hours,
  minimum_hours,
  duration_estimate,
  sessions_per_week,
  is_featured,
  sort_order
) values
  -- A. Digital Skills & Productivity
  (
    'Digital Skills Essentials',
    'digital-skills-essentials',
    'A practical introduction to essential computer and digital skills for learners who want to become confident using computers and everyday digital tools.',
    'Build digital confidence from the ground up. This course is designed for complete beginners to master computer navigation, file management, the modern web, online safety, and digital productivity tools.',
    'Digital Skills & Productivity',
    'BEGINNER',
    7,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone can start without previous experience.',
    '/images/courses/digital-skills.webp',
    4000,
    4.00,
    12,
    6,
    '6–8 weeks',
    2,
    true,
    1
  ),
  (
    'Microsoft Office Essentials',
    'microsoft-office-essentials',
    'Practical introduction to everyday productivity using Microsoft Office applications (Word, PowerPoint, Excel).',
    'Master the world''s most widely used business and academic productivity suite. Learn to draft clean formatted documents in Word, design compelling presentations in PowerPoint, and organize data with formulas and charts in Excel.',
    'Digital Skills & Productivity',
    'BEGINNER',
    9,
    'COMING_SOON',
    'NONE',
    '🟢 No Prior Knowledge — Anyone can start without previous experience.',
    '/images/courses/msoffice.webp',
    4000,
    4.00,
    16,
    6,
    '2 months',
    2,
    false,
    2
  ),
  (
    'Canva Digital Skills',
    'canva-digital-skills',
    'Learn how to use Canva to create professional digital content for school, personal projects, social media, and basic business needs.',
    'Unlock your visual creativity with Canva. Master colour palettes, layout, typography, and branded templates to craft stunning flyers, social media content, slide decks, and digital media.',
    'Digital Skills & Productivity',
    'BEGINNER',
    9,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone can start without previous experience.',
    '/images/courses/design.webp',
    4500,
    4.50,
    16,
    6,
    '2 months',
    2,
    true,
    3
  ),

  -- B. Web Development
  (
    'Introduction to Web Development',
    'introduction-to-web-development',
    'A beginner-friendly introduction to how websites are structured, styled, and published using HTML, CSS, and Bootstrap.',
    'Learn how the modern web works by building real websites from scratch. Master semantic HTML for structure, CSS for styling, layout systems (Flexbox, Grid), Bootstrap components, and publish live to the web.',
    'Web Development',
    'BEGINNER',
    11,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Complete beginners can register directly.',
    '/images/courses/web-dev.jpg',
    5500,
    5.50,
    20,
    8,
    '2–3 months',
    2,
    true,
    4
  ),
  (
    'Frontend Web Development',
    'frontend-web-development',
    'Build interactive and responsive web applications by combining modern frontend technologies and JavaScript.',
    'Level up from static HTML to dynamic, interactive frontend web apps. Master the DOM, event handling, asynchronous JavaScript (fetch API), state manipulation, and responsive UI components.',
    'Web Development',
    'INTERMEDIATE',
    12,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — Introduction to Web Development or basic HTML/CSS knowledge.',
    '/images/courses/web-dev.jpg',
    6500,
    7.00,
    28,
    8,
    '3–4 months',
    2,
    false,
    5
  ),
  (
    'Backend Web Development',
    'backend-web-development',
    'Learn how the server side of web applications works and how to build backend systems, databases, and APIs.',
    'Discover what powers the web behind the screen. Learn server-side programming, RESTful API architecture, relational database design with SQL, secure user authentication, and cloud backends.',
    'Web Development',
    'INTERMEDIATE',
    14,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — Basic programming knowledge (JavaScript or Python).',
    '/images/courses/backend.jpg',
    8000,
    9.00,
    32,
    8,
    '3–4 months',
    2,
    false,
    6
  ),
  (
    'Full-Stack Web Development',
    'full-stack-web-development',
    'Learn how to build complete, production-ready web applications from frontend interface to backend logic and database.',
    'The complete software engineering journey. Combine modern frontend frameworks (React/Next.js), scalable backend architectures, cloud databases, authentication, payments, and automated deployment.',
    'Web Development',
    'ADVANCED',
    15,
    'COMING_SOON',
    'REQUIRED',
    '🔴 Required Prerequisite — Prior basic programming and web development knowledge.',
    '/images/courses/backend.jpg',
    9500,
    11.00,
    44,
    10,
    '4–6 months',
    2,
    false,
    7
  ),

  -- C. Programming
  (
    'JavaScript Programming Language',
    'javascript-programming-language',
    'Learn JavaScript from the fundamentals and build a strong programming foundation using practical exercises and projects.',
    'Master the programming language of the internet. From core computational fundamentals to object-oriented structures, DOM manipulation, and asynchronous patterns, write clean, powerful JavaScript.',
    'Programming',
    'BEGINNER',
    11,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone can start without previous programming experience.',
    '/images/courses/javascript.jpg',
    5500,
    6.00,
    24,
    8,
    '2–3 months',
    2,
    true,
    8
  ),
  (
    'Fundamentals of Python Programming Language',
    'fundamentals-of-python',
    'A beginner-friendly introduction to programming with Python — the most readable and versatile language in the world.',
    'Start your coding journey with Python. Known for its clear syntax, Python is the top choice for AI, data science, and automation. Master computational logic, interactive scripts, and algorithmic thinking.',
    'Programming',
    'BEGINNER',
    10,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Perfectly suited for absolute beginners to code.',
    '/images/courses/python.jpg',
    5500,
    6.00,
    20,
    8,
    '2–3 months',
    2,
    true,
    9
  ),
  (
    'Python Programming Language Essentials',
    'python-programming-essentials',
    'Move beyond Python fundamentals and develop stronger programming skills through practical application and OOP.',
    'Deepen your Python skills for real-world software engineering. Master object-oriented programming (OOP), file I/O, external REST APIs, JSON parsing, third-party libraries, and code refactoring.',
    'Programming',
    'INTERMEDIATE',
    12,
    'COMING_SOON',
    'REQUIRED',
    '🔴 Required Prerequisite — Fundamentals of Python or equivalent basic coding knowledge.',
    '/images/courses/python.jpg',
    7000,
    8.00,
    28,
    8,
    '3–4 months',
    2,
    false,
    10
  ),
  (
    'Fundamentals of C++',
    'fundamentals-of-cpp',
    'Learn the fundamentals of C++ programming and develop strong computational logic through practical exercises.',
    'C++ is the powerhouse behind game engines, high-speed systems, embedded hardware, and robotics. Master strong typing, memory awareness, algorithmic logic, pointers, and object-oriented concepts.',
    'Programming',
    'BEGINNER',
    13,
    'COMING_SOON',
    'NONE',
    '🟢 No Prior Knowledge — Suitable for ambitious learners ready for foundational systems programming.',
    '/images/courses/cpp.jpg',
    6500,
    7.00,
    24,
    8,
    '2–3 months',
    2,
    false,
    11
  ),

  -- D. Game Development
  (
    'Game Development with GDevelop',
    'game-development-gdevelop',
    'Learn how to create 2D games using GDevelop and visual event-based programming without coding roadblocks.',
    'Turn your gaming ideas into playable realities! Learn game design principles, sprites, mechanics, physics, enemy AI, health systems, sound, and publish your game to the web and mobile.',
    'Game Development',
    'BEGINNER',
    8,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone can start building games right away.',
    '/images/courses/gdevelop.jpg',
    5000,
    5.50,
    20,
    8,
    '2–3 months',
    2,
    true,
    12
  ),
  (
    'Game Development with C# and Unity Engine',
    'game-development-unity-csharp',
    'Learn professional game development using the industry-standard Unity engine and C# programming.',
    'Step into the world of professional game development. Learn the Unity editor, 3D/2D space, physics engines, C# scripting, game mechanics, particle systems, user interfaces, and audio engineering.',
    'Game Development',
    'INTERMEDIATE',
    12,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — Basic programming knowledge (logic, variables, conditionals).',
    '/images/courses/unity.jpg',
    7500,
    8.50,
    32,
    8,
    '3–4 months',
    2,
    false,
    13
  ),

  -- E. Robotics & IoT
  (
    'Basic Robotics and Programming with PictoBlox',
    'robotics-pictoblox',
    'An introductory robotics and programming course combining visual block coding, AI tools, and interactive hardware simulations.',
    'The ideal starting point for young innovators. PictoBlox combines Scratch-style visual coding with real robotics, computer vision, and electronics simulations to build exciting automated machines.',
    'Robotics & IoT',
    'BEGINNER',
    8,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Perfect for curious children and beginners.',
    '/images/courses/pictoblox.jpg',
    5500,
    6.00,
    20,
    8,
    '2–3 months',
    2,
    true,
    14
  ),
  (
    'Robotics Essentials and Programming with Arduino IDE',
    'robotics-arduino-ide',
    'Learn the foundations of physical computing and robotics using Arduino microcontrollers and the Arduino IDE.',
    'Graduate from visual blocks to real C/C++ embedded code. Learn to read sensors, drive DC motors, servos, and steppers, wire breadboards safely, use serial debugging, and program autonomous robotics.',
    'Robotics & IoT',
    'INTERMEDIATE',
    11,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — Basic programming or electronics familiarity.',
    '/images/courses/arduino.jpg',
    7000,
    8.00,
    28,
    8,
    '3–4 months',
    2,
    false,
    15
  ),
  (
    'IoT and Robotics',
    'iot-and-robotics',
    'Explore how connected devices, cloud telemetry, microcontrollers, and robotics converge in the Internet of Things.',
    'Connect hardware to the cloud. Using WiFi/Bluetooth-enabled microcontrollers (ESP32/NodeMCU), capture sensor data, publish telemetry to cloud brokers via MQTT, and build remotely operated smart devices.',
    'Robotics & IoT',
    'INTERMEDIATE',
    13,
    'COMING_SOON',
    'REQUIRED',
    '🔴 Required Prerequisite — Basic programming and electronics/robotics knowledge.',
    '/images/courses/iot.jpg',
    8500,
    9.50,
    32,
    8,
    '3–4 months',
    2,
    false,
    16
  ),

  -- F. Artificial Intelligence
  (
    'AI Productivity Essentials',
    'ai-productivity-essentials',
    'Learn how to use modern AI tools effectively for learning, research, productivity, creativity, and everyday digital work.',
    'Transform the way you study, research, write, and work. Master advanced prompt engineering with ChatGPT, Claude, and Gemini, automated research workflows, and responsible AI ethics.',
    'Artificial Intelligence',
    'BEGINNER',
    10,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Open to anyone looking to master generative AI tools.',
    '/images/courses/ai-productivity.jpg',
    5500,
    6.00,
    16,
    6,
    '2 months',
    2,
    true,
    17
  ),
  (
    'AI Video Generation',
    'ai-video-generation',
    'Learn how to create cinematic videos using modern AI-powered generation tools and combine AI outputs into polished video projects.',
    'Direct videos without a physical film crew. Learn state-of-the-art AI video tools (Runway, Pika, Kling, Midjourney). Master character consistency, cinematic camera prompts, voice synthesis, and editing.',
    'Artificial Intelligence',
    'INTERMEDIATE',
    11,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone passionate about digital storytelling can join.',
    '/images/courses/ai-video.webp',
    6500,
    7.50,
    20,
    8,
    '2–3 months',
    2,
    true,
    18
  ),
  (
    'AI Content Creation',
    'ai-content-creation',
    'Use AI tools to create and combine text, images, audio, video, and other digital content into cohesive creative campaigns.',
    'Become a one-person digital media agency. Learn to generate compelling copy, photorealistic images, voice narrations, custom music, and visual graphics for cross-platform campaigns.',
    'Artificial Intelligence',
    'BEGINNER',
    10,
    'COMING_SOON',
    'NONE',
    '🟢 No Prior Knowledge — Suitable for creators, students, and digital marketers.',
    '/images/courses/ai-content.webp',
    6000,
    6.50,
    18,
    6,
    '2 months',
    2,
    false,
    19
  ),
  (
    'AI-Assisted Software Development',
    'ai-assisted-software-development',
    'Learn how modern AI coding tools support software development without replacing fundamental programming logic.',
    'Supercharge your engineering capability. Learn how developers use AI pairing tools (GitHub Copilot, Cursor IDE, Claude Code) to scaffold architectures, explain legacy codebases, write unit tests, and refactor.',
    'Artificial Intelligence',
    'INTERMEDIATE',
    14,
    'COMING_SOON',
    'REQUIRED',
    '🔴 Required Prerequisite — Prior basic programming knowledge in any major language.',
    '/images/courses/ai-software.jpg',
    8500,
    10.00,
    28,
    8,
    '3–4 months',
    2,
    false,
    20
  ),

  -- G. UI/UX & Product Design
  (
    'UI/UX Design Essentials',
    'ui-ux-design-essentials',
    'Learn the foundations of designing useful, attractive, and user-friendly digital interfaces in Figma.',
    'Discover how great digital products are created. Learn user research, user journey mapping, wireframing, typography, color theory, layout grids, Figma component systems, and clickable prototypes.',
    'UI/UX & Product Design',
    'BEGINNER',
    11,
    'PUBLISHED',
    'NONE',
    '🟢 No Prior Knowledge — Anyone with an interest in design can join.',
    '/images/courses/uiux.webp',
    5500,
    6.00,
    20,
    8,
    '2–3 months',
    2,
    true,
    21
  ),
  (
    'Product UI/UX Design',
    'product-ui-ux-design',
    'Develop complete digital product designs from user research and wireframes to design systems and interactive prototypes.',
    'Level up to professional product design. Master complex design systems with design tokens, responsive web & mobile UI states, micro-interactions, accessibility (WCAG), and portfolio case studies.',
    'UI/UX & Product Design',
    'INTERMEDIATE',
    13,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — UI/UX Design Essentials or basic Figma skills.',
    '/images/courses/uiux.webp',
    7500,
    8.50,
    32,
    8,
    '3–4 months',
    2,
    false,
    22
  ),

  -- H. Digital Design
  (
    'Graphics Design Essentials',
    'graphics-design-essentials',
    'Learn the fundamentals of visual design and create practical digital graphics for marketing and media.',
    'Build a solid foundation in graphic design. Learn visual communication principles, color psychology, typography selection, layout composition, and create marketing assets for print and digital media.',
    'Digital Design',
    'BEGINNER',
    10,
    'COMING_SOON',
    'NONE',
    '🟢 No Prior Knowledge — Open to all visual thinkers and beginners.',
    '/images/courses/design.webp',
    4500,
    5.00,
    16,
    6,
    '2 months',
    2,
    false,
    23
  ),
  (
    'Professional Graphics Design',
    'professional-graphics-design',
    'Develop advanced graphic design and branding skills using professional design tools (Adobe Photoshop, Illustrator, Figma).',
    'Step into commercial graphic design. Master vector logo creation, full brand identity guidelines, photo manipulation, editorial magazine layouts, and print pre-press preparation (CMYK, bleeds).',
    'Digital Design',
    'INTERMEDIATE',
    13,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — Graphics Design Essentials or design tool experience.',
    '/images/courses/design.webp',
    6500,
    7.50,
    24,
    8,
    '2–3 months',
    2,
    false,
    24
  ),

  -- I. Digital Business & Entrepreneurship
  (
    'Digital Entrepreneurship Essentials',
    'digital-entrepreneurship-essentials',
    'Learn the fundamentals of starting, presenting, and managing a modern digital-focused business or project.',
    'Turn ideas into viable digital ventures. Discover how to identify market problems, validate ideas with customers, create basic branding, design digital marketing funnels, and present pitch decks.',
    'Digital Business & Entrepreneurship',
    'BEGINNER',
    13,
    'COMING_SOON',
    'NONE',
    '🟢 No Prior Knowledge — Ideal for aspiring young founders and creators.',
    '/images/courses/business.webp',
    5500,
    6.00,
    16,
    6,
    '2 months',
    2,
    false,
    25
  ),
  (
    'Freelancing & Digital Creative Business',
    'freelancing-digital-creative-business',
    'Learn how to turn practical digital skills into freelance services and a sustainable creative business.',
    'Monetize your technical and creative skills. Learn how to package skills into high-demand freelance service offers, build a compelling portfolio, find clients, write proposals, and manage projects.',
    'Digital Business & Entrepreneurship',
    'INTERMEDIATE',
    14,
    'COMING_SOON',
    'RECOMMENDED',
    '🟡 Recommended Prerequisite — At least one practical digital skill (coding, design, AI, or video).',
    '/images/courses/freelance.webp',
    6500,
    7.50,
    18,
    6,
    '2 months',
    2,
    false,
    26
  );

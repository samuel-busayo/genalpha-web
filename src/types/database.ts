// GenAlpha Online Class — Supabase Database Type Definition
// This file provides TypeScript types that match the DB schema in 001_initial_schema.sql

export type UserRole = 'ADMIN' | 'INSTRUCTOR' | 'PARENT' | 'LEARNER' | 'INDIVIDUAL';
export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'COMING_SOON' | 'ARCHIVED';
export type PrerequisiteType = 'NONE' | 'RECOMMENDED' | 'REQUIRED';
export type CourseDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type ApplicationStatus =
  | 'SUBMITTED' | 'UNDER_REVIEW' | 'NEEDS_INFORMATION' | 'INSTRUCTOR_MATCHING'
  | 'INSTRUCTOR_ASSIGNED' | 'KYI_PENDING' | 'KYI_COMPLETED' | 'AWAITING_CONFIRMATION'
  | 'PAYMENT_PENDING' | 'ENROLLED' | 'REJECTED' | 'CANCELLED';
export type EnrollmentStatus = 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'CANCELLED';
export type SessionStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'RESCHEDULED' | 'NO_SHOW';
export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EXCUSED';
export type AssignmentStatus = 'PENDING' | 'SUBMITTED' | 'REVIEWED' | 'RESUBMISSION_REQUIRED' | 'COMPLETED';
export type SubmissionType = 'TEXT' | 'FILE' | 'LINK' | 'IMAGE';
export type KYIStatus = 'NOT_SCHEDULED' | 'SCHEDULED' | 'COMPLETED';
export type PaymentStatus = 'PENDING' | 'PAID' | 'PARTIAL' | 'OVERDUE' | 'REFUNDED';
export type NotificationType =
  | 'APPLICATION_RECEIVED' | 'APPLICATION_APPROVED' | 'INSTRUCTOR_ASSIGNED'
  | 'KYI_SCHEDULED' | 'KYI_REMINDER' | 'ENROLLMENT_CONFIRMED' | 'CLASS_REMINDER'
  | 'CLASS_CANCELLED' | 'ASSIGNMENT_CREATED' | 'ASSIGNMENT_SUBMITTED' | 'ASSIGNMENT_REVIEWED'
  | 'REPORT_AVAILABLE' | 'BADGE_AWARDED' | 'CERTIFICATE_ISSUED' | 'PAYMENT_RECEIVED'
  | 'PAYMENT_REMINDER' | 'INSTRUCTOR_CHANGE_REQUEST' | 'GENERAL';

// ---- Row Types ----

export interface Profile {
  id: string;
  role: UserRole;
  first_name: string | null;
  last_name: string | null;
  display_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  timezone: string;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface ParentProfile {
  id: string;
  user_id: string;
  occupation: string | null;
  relationship: string | null;
  created_at: string;
}

export interface LearnerProfile {
  id: string;
  user_id: string | null;
  parent_id: string | null;
  first_name: string;
  last_name: string;
  date_of_birth: string | null;
  gender: string | null;
  current_school: string | null;
  education_level: string | null;
  prior_experience: string | null;
  learning_goal: string | null;
  timezone: string;
  is_individual: boolean;
  created_at: string;
  updated_at: string;
}

export interface InstructorProfile {
  id: string;
  user_id: string;
  headline: string | null;
  bio: string | null;
  expertise: string[] | null;
  qualifications: string | null;
  experience_years: number;
  teaching_style: string | null;
  max_students: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseHour {
  hour_number: number;
  title: string;
  learn: string;
  do_activity: string;
  can_now: string;
}

export interface Course {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  category: string | null;
  difficulty: CourseDifficulty;
  target_age_min: number | null;
  target_age_max: number | null;
  status: CourseStatus;
  prerequisite_type?: PrerequisiteType;
  prerequisite_text?: string | null;
  core_areas?: string[];
  practical_project?: string | null;
  extend_if?: string | null;
  syllabus_hours?: CourseHour[];
  thumbnail_url: string | null;
  price_per_hour_ngn: number | null;
  price_per_hour_usd: number | null;
  recommended_hours: number | null;
  minimum_hours: number;
  duration_estimate: string | null;
  sessions_per_week: number;
  session_duration_hrs: number;
  sort_order: number;
  is_featured: boolean;
  course_modules?: any[];
  course_requirements?: any[];
  course_outcomes?: any[];
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  applicant_user_id: string;
  learner_id: string;
  course_id: string;
  difficulty: CourseDifficulty;
  status: ApplicationStatus;
  admin_notes: string | null;
  rejection_reason: string | null;
  preferred_currency: string;
  submitted_at: string;
  reviewed_at: string | null;
  enrolled_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: string;
  application_id: string;
  learner_id: string;
  course_id: string;
  instructor_id: string;
  status: EnrollmentStatus;
  start_date: string;
  expected_end_date: string | null;
  hours_purchased: number;
  hours_consumed: number;
  price_per_hour_ngn: number | null;
  price_per_hour_usd: number | null;
  preferred_currency: string;
  payment_status: PaymentStatus;
  schedule_day: number | null;
  schedule_time: string | null;
  schedule_timezone: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  criteria: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Certificate {
  id: string;
  enrollment_id: string;
  learner_id: string;
  course_id: string;
  instructor_id: string;
  certificate_number: string;
  learner_name: string;
  course_name: string;
  difficulty: string;
  completed_at: string;
  issued_at: string;
  file_url: string | null;
  is_revoked: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

// ---- Supabase Database Shape ----
// We use a permissive shape so queries work without generated types from the CLI

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Database = any;

// ---- Registration Form Types ----

export interface SchedulePreference {
  day_of_week: number;
  start_time: string;
  end_time: string;
}

export interface RegistrationFormData {
  account_type: 'individual' | 'parent';
  learner_first_name: string;
  learner_last_name: string;
  date_of_birth: string;
  current_school: string;
  education_level: string;
  prior_experience: string;
  learning_goal: string;
  course_id: string;
  difficulty: CourseDifficulty;
  timezone: string;
  preferred_currency: 'NGN' | 'USD';
  schedule_preferences: SchedulePreference[];
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
}

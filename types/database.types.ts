export type UserRole = "student" | "organizer" | "admin";

export type ResourceType = "notes" | "pyq" | "guide" | "syllabus" | "cheat_sheet";

export type QuestionCategory = "Academics" | "Tech" | "Projects" | "Campus Info" | "Placements";

export type HackathonMode = "Online" | "Offline" | "Hybrid";

export type DeadlinePriority = "Low" | "Medium" | "High" | "Urgent";

export type CommunityType = "auto_college" | "auto_branch" | "auto_year" | "interest";

export interface College {
  id: string;
  name: string;
  domain: string;
  state: string;
  is_verified: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  college_id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  branch: string;
  year_of_study: number;
  roll_number?: string;
  phone?: string;
  bio?: string;
  skills: string[];
  interests: string[];
  role: UserRole;
  is_verified: boolean;
  is_banned: boolean;
  college?: College;
  created_at: string;
  updated_at: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  subject: string;
  semester: number;
  branch: string;
  academic_year: string;
  type: ResourceType;
  file_url: string;
  file_size: number;
  file_type: string;
  thumbnail_url?: string;
  uploaded_by: string;
  college_id: string;
  upvotes_count: number;
  downloads_count: number;
  is_hidden: boolean;
  author?: Profile;
  has_upvoted?: boolean;
  has_bookmarked?: boolean;
  created_at: string;
}

export interface ResourceRequest {
  id: string;
  subject: string;
  branch: string;
  semester: number;
  description: string;
  requested_by: string;
  requester?: Profile;
  fulfilled_by_resource_id?: string;
  is_fulfilled: boolean;
  created_at: string;
}

export interface Question {
  id: string;
  title: string;
  body: string;
  category: QuestionCategory;
  image_url?: string;
  author_id: string;
  college_id: string;
  accepted_answer_id?: string;
  answers_count: number;
  is_hidden: boolean;
  author?: Profile;
  created_at: string;
  updated_at: string;
}

export interface Answer {
  id: string;
  question_id: string;
  author_id: string;
  body: string;
  is_accepted: boolean;
  upvotes_count: number;
  is_hidden: boolean;
  author?: Profile;
  created_at: string;
}

export interface Hackathon {
  id: string;
  title: string;
  description: string;
  banner_url?: string;
  organizer_name: string;
  organizer_id?: string;
  deadline: string;
  event_date: string;
  mode: HackathonMode;
  prize_pool: string;
  eligibility: string;
  registration_url: string;
  tags: string[];
  college_id?: string;
  is_featured: boolean;
  created_at: string;
}

export interface TeamPost {
  id: string;
  hackathon_id: string;
  author_id: string;
  title: string;
  skills_needed: string[];
  current_members_count: number;
  max_members: number;
  contact_type: "whatsapp" | "email";
  contact_value: string;
  author?: Profile;
  created_at: string;
}

export interface Deadline {
  id: string;
  user_id: string;
  title: string;
  due_date: string;
  priority: DeadlinePriority;
  category: "Assignment" | "Exam" | "Hackathon" | "Project" | "Other";
  is_completed: boolean;
  source_hackathon_id?: string;
  created_at: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  type: CommunityType;
  college_id?: string;
  branch?: string;
  year?: number;
  icon?: string;
  members_count: number;
  created_at: string;
}

export interface Post {
  id: string;
  community_id: string;
  author_id: string;
  content: string;
  image_url?: string;
  is_announcement: boolean;
  likes_count: number;
  comments_count: number;
  is_hidden: boolean;
  author?: Profile;
  has_liked?: boolean;
  created_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  is_hidden: boolean;
  author?: Profile;
  created_at: string;
}

export interface Report {
  id: string;
  reporter_id: string;
  content_type: "resource" | "question" | "answer" | "post" | "comment" | "user";
  content_id: string;
  reason: string;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  reviewed_by?: string;
  reporter?: Profile;
  created_at: string;
}

export interface WaitlistEntry {
  id: string;
  email: string;
  source: string;
  college?: string;
  created_at: string;
}


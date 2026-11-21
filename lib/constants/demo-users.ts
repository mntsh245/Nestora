import { Profile } from "@/types/database.types";

export interface DemoUserCredential {
  email: string;
  pass: string;
  role: "student" | "organizer" | "admin";
  name: string;
  subtitle: string;
  badge: string;
  profile: Profile;
}

export const DEMO_USERS: DemoUserCredential[] = [
  {
    email: "student@demo.nestora.dev",
    pass: "Demo@12345",
    role: "student",
    name: "Aarav Sharma",
    subtitle: "CSE, 3rd Year • BBDITM",
    badge: "Verified Student",
    profile: {
      id: "usr-demo-aarav",
      college_id: "col-bbditm",
      email: "student@demo.nestora.dev",
      full_name: "Aarav Sharma",
      branch: "Computer Science & Engineering",
      year_of_study: 3,
      roll_number: "220054010001",
      bio: "Full-stack developer & open-source contributor. Preparing for SWE internships. Love building high-impact student tools.",
      skills: ["React", "Python", "DSA", "Next.js", "TypeScript", "Tailwind CSS"],
      interests: ["System Design", "Competitive Programming", "Hackathons", "AI/ML"],
      role: "student",
      is_verified: true,
      is_banned: false,
      created_at: new Date(Date.now() - 90 * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    email: "priya@demo.nestora.dev",
    pass: "Demo@12345",
    role: "student",
    name: "Priya Patel",
    subtitle: "ECE, 2nd Year • BBDITM",
    badge: "Verified Student",
    profile: {
      id: "usr-demo-priya",
      college_id: "col-bbditm",
      email: "priya@demo.nestora.dev",
      full_name: "Priya Patel",
      branch: "Electronics & Communication",
      year_of_study: 2,
      roll_number: "230054020015",
      bio: "Passionate about Embedded Systems, IoT, and Robotics. Always looking for collaborative hardware hackathons.",
      skills: ["IoT", "C++", "Arduino", "Embedded C", "Circuit Design"],
      interests: ["Robotics", "Hardware Hackathons", "VLSI", "Signal Processing"],
      role: "student",
      is_verified: true,
      is_banned: false,
      created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    email: "organizer@demo.nestora.dev",
    pass: "Demo@12345",
    role: "organizer",
    name: "Vikram Sengupta",
    subtitle: "Lead Organizer • Tech Club & Hackathons",
    badge: "Club Organizer",
    profile: {
      id: "usr-demo-vikram",
      college_id: "col-bbditm",
      email: "organizer@demo.nestora.dev",
      full_name: "Vikram Sengupta",
      branch: "Information Technology",
      year_of_study: 4,
      roll_number: "210054013042",
      bio: "Secretary, BBDITM Developer Student Club. Curating premier national hackathons, mentorship sessions, and campus coding jams.",
      skills: ["Community Leadership", "Event Ops", "Flutter", "Cloud Architecture"],
      interests: ["Hackathons", "Tech Talks", "Placements", "Open Source"],
      role: "organizer",
      is_verified: true,
      is_banned: false,
      created_at: new Date(Date.now() - 180 * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    email: "admin@demo.nestora.dev",
    pass: "Demo@12345",
    role: "admin",
    name: "Dr. Sandeep Rao",
    subtitle: "Campus Admin & Moderation Lead",
    badge: "Campus Admin",
    profile: {
      id: "usr-demo-admin",
      college_id: "col-bbditm",
      email: "admin@demo.nestora.dev",
      full_name: "Dr. Sandeep Rao",
      branch: "Faculty of Engineering",
      year_of_study: 4,
      bio: "Faculty Coordinator & System Administrator. Ensuring safety, academic integrity, and quality moderation across NESTORA.",
      skills: ["Moderation", "Academic Affairs", "Research", "Cybersecurity"],
      interests: ["Student Welfare", "Campus Safety", "Curriculum Design"],
      role: "admin",
      is_verified: true,
      is_banned: false,
      created_at: new Date(Date.now() - 365 * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
];

export function isDemoModeEnabled(): boolean {
  if (typeof window !== "undefined") {
    // Client check
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_FORCE_DEMO !== "true") {
      return false;
    }
    return process.env.NEXT_PUBLIC_DEMO_MODE === "true" || true; // enabled by default in local dev
  }
  return process.env.NEXT_PUBLIC_DEMO_MODE === "true" || process.env.NODE_ENV !== "production";
}


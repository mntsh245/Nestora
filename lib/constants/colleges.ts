export interface CollegeInfo {
  id: string;
  name: string;
  domain: string;
  state: string;
  branches: string[];
}

export const ALLOWED_COLLEGES: CollegeInfo[] = [
  {
    id: "col-demo",
    name: "NESTORA Demo University",
    domain: "demo.nestora.dev",
    state: "Virtual Campus",
    branches: ["Computer Science & Engineering", "Electronics & Communication", "Information Technology", "Mechanical Engineering"],
  },
  {
    id: "col-bbditm",
    name: "Babu Banarasi Das Institute of Technology & Management (BBDITM)",
    domain: "bbditm.ac.in",
    state: "Uttar Pradesh",
    branches: ["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering"],
  },
  {
    id: "col-iitd",
    name: "Indian Institute of Technology Delhi",
    domain: "iitd.ac.in",
    state: "New Delhi",
    branches: ["Computer Science & Engineering", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering"],
  },
  {
    id: "col-dtu",
    name: "Delhi Technological University",
    domain: "dtu.ac.in",
    state: "Delhi",
    branches: ["Computer Engineering", "Information Technology", "Software Engineering", "Electronics & Communication"],
  },
  {
    id: "col-nitk",
    name: "National Institute of Technology Karnataka, Surathkal",
    domain: "nitk.edu.in",
    state: "Karnataka",
    branches: ["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Mechanical Engineering"],
  },
];

export function isAllowedCollegeEmail(email: string): { isAllowed: boolean; college?: CollegeInfo } {
  if (!email || !email.includes("@")) {
    return { isAllowed: false };
  }

  const domain = email.split("@")[1].toLowerCase().trim();
  const matched = ALLOWED_COLLEGES.find((c) => c.domain.toLowerCase() === domain);

  if (matched) {
    return { isAllowed: true, college: matched };
  }

  return { isAllowed: false };
}


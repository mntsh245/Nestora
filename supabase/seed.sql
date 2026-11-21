-- NESTORA Seed Data (Pilot Colleges & Initial Records)

-- 1. Demo & Pilot Colleges
INSERT INTO colleges (id, name, domain, state, is_verified) VALUES
('b0000000-0000-0000-0000-000000000001', 'NESTORA Demo University', 'demo.nestora.dev', 'Virtual Campus', true),
('b0000000-0000-0000-0000-000000000002', 'Babu Banarasi Das Institute of Technology & Management (BBDITM)', 'bbditm.ac.in', 'Uttar Pradesh', true);

-- 2. Communities
INSERT INTO communities (id, name, slug, description, type, college_id, icon, members_count) VALUES
('c0000000-0000-0000-0000-000000000001', 'BBDITM Campus Hub', 'bbditm-campus', 'Official campus commons for notices and events.', 'auto_college', 'b0000000-0000-0000-0000-000000000002', 'GraduationCap', 1420),
('c0000000-0000-0000-0000-000000000002', 'Computer Science & Engineering', 'cse-department', 'CSE discussions, labs, and project inquiries.', 'auto_branch', 'b0000000-0000-0000-0000-000000000002', 'Code', 680),
('c0000000-0000-0000-0000-000000000003', 'Full Stack & Web Dev Guild', 'web-development', 'Modern web technologies, open source, and projects.', 'interest', NULL, 'Globe', 850),
('c0000000-0000-0000-0000-000000000004', 'DSA & Problem Solving', 'dsa-competitive-programming', 'Competitive programming and interview prep.', 'interest', NULL, 'Cpu', 940);


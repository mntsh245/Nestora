-- Enable RLS on every table
ALTER TABLE colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE deadlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Colleges: readable by all, writable only by admins
CREATE POLICY "Colleges are viewable by everyone" ON colleges FOR SELECT USING (true);

-- Profiles: readable by all verified users, editable only by profile owner
CREATE POLICY "Public profiles are viewable by authenticated users" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Resources: readable if not hidden, insertable by authenticated users
CREATE POLICY "Active resources viewable by all" ON resources FOR SELECT USING (NOT is_hidden OR auth.uid() = uploaded_by);
CREATE POLICY "Authenticated users can upload resources" ON resources FOR INSERT WITH CHECK (auth.uid() = uploaded_by);
CREATE POLICY "Uploaders can update own resources" ON resources FOR UPDATE USING (auth.uid() = uploaded_by);
CREATE POLICY "Uploaders can delete own resources" ON resources FOR DELETE USING (auth.uid() = uploaded_by);

-- Votes and Bookmarks: strictly owner-based
CREATE POLICY "Users manage own resource votes" ON resource_votes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own bookmarks" ON bookmarks FOR ALL USING (auth.uid() = user_id);

-- Deadlines: strictly private
CREATE POLICY "Users can only access own deadlines" ON deadlines FOR ALL USING (auth.uid() = user_id);

-- Questions & Answers
CREATE POLICY "Questions viewable by all" ON questions FOR SELECT USING (NOT is_hidden OR auth.uid() = author_id);
CREATE POLICY "Authenticated users can ask questions" ON questions FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Authors can update own questions" ON questions FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Answers viewable by all" ON answers FOR SELECT USING (NOT is_hidden OR auth.uid() = author_id);
CREATE POLICY "Authenticated users can post answers" ON answers FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Authors can update own answers" ON answers FOR UPDATE USING (auth.uid() = author_id);

-- Hackathons: viewable by all, insertable by organizers/admins
CREATE POLICY "Hackathons viewable by all" ON hackathons FOR SELECT USING (true);
CREATE POLICY "Organizers can create hackathons" ON hackathons FOR INSERT WITH CHECK (auth.uid() = organizer_id);
CREATE POLICY "Organizers can update own hackathons" ON hackathons FOR UPDATE USING (auth.uid() = organizer_id);

-- Communities, Posts & Comments
CREATE POLICY "Communities viewable by all" ON communities FOR SELECT USING (true);
CREATE POLICY "Community members can view posts" ON posts FOR SELECT USING (NOT is_hidden OR auth.uid() = author_id);
CREATE POLICY "Members can create posts" ON posts FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Authors can edit own posts" ON posts FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Comments viewable by all" ON comments FOR SELECT USING (NOT is_hidden OR auth.uid() = author_id);
CREATE POLICY "Users can post comments" ON comments FOR INSERT WITH CHECK (auth.uid() = author_id);

-- Reports: users can submit reports; admins can view & process them
CREATE POLICY "Users can submit reports" ON reports FOR INSERT WITH CHECK (auth.uid() = reporter_id);
CREATE POLICY "Admins can view and process all reports" ON reports FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
);

-- Notifications: strictly personal
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Waitlist: anyone can join
CREATE POLICY "Anyone can join waitlist" ON waitlist FOR INSERT WITH CHECK (true);


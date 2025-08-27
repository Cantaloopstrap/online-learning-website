USE course;

-- Insert sample programs
INSERT INTO programs (title, description) VALUES
('Web Development Fundamentals', 'Learn the basics of HTML, CSS, and JavaScript to build modern web applications'),
('React.js Mastery', 'Master React.js framework including hooks, state management, and best practices'),
('Node.js Backend Development', 'Build scalable backend applications with Node.js, Express, and MongoDB'),
('Python for Data Science', 'Learn Python programming with focus on data analysis, visualization, and machine learning'),
('Mobile App Development', 'Create cross-platform mobile applications using React Native'),
('DevOps Engineering', 'Master CI/CD, containerization, and cloud deployment strategies'),
('Cybersecurity Fundamentals', 'Learn essential security concepts and ethical hacking techniques'),
('UI/UX Design Principles', 'Design beautiful and user-friendly interfaces'),
('Machine Learning with Python', 'Implement machine learning algorithms and neural networks'),
('Full Stack Development', 'Become a complete full-stack developer with modern technologies');

-- Insert modules for Web Development Fundamentals (program_id = 1)
INSERT INTO modules (program_id, title, description, order_num) VALUES
(1, 'HTML Basics', 'Learn semantic HTML and document structure', 1),
(1, 'CSS Styling', 'Master CSS layouts, animations, and responsive design', 2),
(1, 'JavaScript Fundamentals', 'Understand JavaScript basics and DOM manipulation', 3),
(1, 'Project: Portfolio Website', 'Build your first portfolio website', 4);

-- Insert modules for React.js Mastery (program_id = 2)
INSERT INTO modules (program_id, title, description, order_num) VALUES
(2, 'React Basics', 'Components, JSX, and Props', 1),
(2, 'State Management', 'useState, useEffect, and Context API', 2),
(2, 'Advanced Patterns', 'Custom hooks and performance optimization', 3),
(2, 'Project: E-commerce App', 'Build a complete e-commerce application', 4);

-- Insert online courses
INSERT INTO online_courses (program_id, title, url, platform, duration) VALUES
(1, 'HTML Full Course', 'https://www.youtube.com/watch?v=pQN-pnXPaVg', 'YouTube', '2h 10m'),
(1, 'CSS Complete Guide', 'https://www.youtube.com/watch?v=1Rs2ND1ryYc', 'YouTube', '6h 30m'),
(2, 'React JS Crash Course', 'https://www.youtube.com/watch?v=w7ejDZ8SWv8', 'YouTube', '1h 49m'),
(2, 'React Hooks Tutorial', 'https://www.youtube.com/watch?v=dpw9EHDh2bM', 'YouTube', '3h 15m'),
(3, 'Node.js Tutorial', 'https://www.youtube.com/watch?v=TlB_eWDSMt4', 'YouTube', '5h 00m'),
(4, 'Python for Beginners', 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', 'YouTube', '6h 14m');

-- Insert certifications
INSERT INTO certifications (program_id, title, description, requirements) VALUES
(1, 'Web Developer Certificate', 'Certification for completing web development fundamentals', 'Complete all modules and final project'),
(2, 'React Developer Certificate', 'Professional React.js developer certification', 'Pass final assessment with 80% score'),
(3, 'Node.js Backend Certificate', 'Backend development certification', 'Build and deploy a full backend application'),
(4, 'Data Science Certificate', 'Python data science practitioner certificate', 'Complete all projects and assessments');

-- Insert roadmaps
INSERT INTO roadmaps (career_path, description) VALUES
('Frontend Developer', 'Complete path to become a frontend developer'),
('Backend Developer', 'Master server-side development technologies'),
('Full Stack Developer', 'Learn both frontend and backend technologies'),
('Data Scientist', 'Journey to become a data science expert'),
('Mobile Developer', 'Build native and cross-platform mobile apps'),
('DevOps Engineer', 'Master deployment and infrastructure management');

-- Insert roadmap steps
INSERT INTO roadmap_steps (roadmap_id, title, description, order_num) VALUES
(1, 'Learn HTML & CSS', 'Master the basics of web structure and styling', 1),
(1, 'JavaScript Fundamentals', 'Understand programming concepts with JavaScript', 2),
(1, 'React.js Framework', 'Build dynamic UIs with React', 3),
(1, 'State Management', 'Learn Redux or Context API', 4),
(1, 'Build Projects', 'Create portfolio projects', 5);

-- Insert forums
INSERT INTO forums (category, description) VALUES
('General Discussion', 'Discuss anything related to programming and technology'),
('Web Development', 'HTML, CSS, JavaScript, and frameworks discussion'),
('Mobile Development', 'iOS, Android, and React Native topics'),
('Data Science', 'Machine learning, AI, and data analysis'),
('Career Advice', 'Job hunting, interviews, and career growth'),
('Project Showcase', 'Share your projects and get feedback');

-- Insert sample users
INSERT INTO users (name, email) VALUES
('John Doe', 'john.doe@example.com'),
('Jane Smith', 'jane.smith@example.com'),
('Bob Johnson', 'bob.johnson@example.com'),
('Alice Brown', 'alice.brown@example.com'),
('Charlie Davis', 'charlie.davis@example.com');

-- Insert sample posts
INSERT INTO posts (forum_id, user_id, title, content) VALUES
(1, 1, 'Welcome to our learning platform!', 'Excited to start learning with everyone here!'),
(2, 2, 'Best resources for learning React?', 'What are your favorite resources for learning React.js?'),
(3, 3, 'React Native vs Flutter', 'Which one should I choose for mobile development?'),
(4, 4, 'Getting started with Machine Learning', 'Any tips for beginners in ML?'),
(5, 5, 'How to prepare for technical interviews?', 'Share your interview preparation strategies');

-- Insert sample comments
INSERT INTO comments (post_id, user_id, content) VALUES
(1, 2, 'Welcome! Happy to have you here!'),
(1, 3, 'Looking forward to learning together!'),
(2, 1, 'I recommend the official React documentation'),
(2, 4, 'Try building small projects to practice'),
(3, 5, 'Both are great! It depends on your background');

-- Insert about information
INSERT INTO about (title, content, vision, mission) VALUES
('About Our Platform', 'We are dedicated to providing free, high-quality programming education to everyone.', 
'To democratize programming education and make it accessible to all.', 
'Empowering individuals with the skills needed to succeed in the digital economy.');

-- Insert contacts
INSERT INTO contacts (type, value, icon) VALUES
('Email', 'support@learningplatform.com', 'faEnvelope'),
('Phone', '+1 234 567 8900', 'faPhone'),
('Address', '123 Tech Street, Silicon Valley, CA', 'faMapMarkerAlt'),
('LinkedIn', 'https://linkedin.com/company/learningplatform', 'faLinkedin'),
('Twitter', 'https://twitter.com/learningplatform', 'faTwitter');

-- Insert documentaries
INSERT INTO documentaries (title, description, url, duration, category) VALUES
('The Internet Story', 'Documentary about the history and evolution of the internet', 'https://www.youtube.com/watch?v=h8K49dD52WA', '50m', 'Technology'),
('AI Revolution', 'Exploring the impact of artificial intelligence on society', 'https://www.youtube.com/watch?v=5dZ_lvDgevk', '1h 20m', 'AI'),
('Coding Bootcamp Experience', 'Following students through intensive coding bootcamp', 'https://www.youtube.com/watch?v=kdEf8gN_Mac', '45m', 'Education'),
('Women in Tech', 'Stories of pioneering women in technology', 'https://www.youtube.com/watch?v=FfPFr5AiVXQ', '1h', 'Diversity');

-- Insert community links
INSERT INTO community_links (platform, url, description, icon) VALUES
('Discord', 'https://discord.gg/learningplatform', 'Join our Discord server for real-time chat', 'faDiscord'),
('GitHub', 'https://github.com/learningplatform', 'Contribute to our open-source projects', 'faGithub'),
('Facebook Group', 'https://facebook.com/groups/learningplatform', 'Connect with learners on Facebook', 'faFacebook'),
('Telegram', 'https://t.me/learningplatform', 'Join our Telegram channel for updates', 'faTelegram'),
('YouTube', 'https://youtube.com/learningplatform', 'Subscribe to our YouTube channel', 'faYoutube');

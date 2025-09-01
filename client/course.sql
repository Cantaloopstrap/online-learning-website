-- ========================
-- Database: Online Learning Website
-- ========================
CREATE DATABASE IF NOT EXISTS course CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE course;

-- DROP TABLES IF YOU WANT FRESH IMPORT (uncomment jika perlu)
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS forums;
DROP TABLE IF EXISTS certifications;
DROP TABLE IF EXISTS online_courses;
DROP TABLE IF EXISTS modules;
DROP TABLE IF EXISTS programs;
DROP TABLE IF EXISTS about_us;
DROP TABLE IF EXISTS contacts;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS community_links;
DROP TABLE IF EXISTS documentaries;
DROP TABLE IF EXISTS roadmaps;

-- Users (guest user)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Contact Us
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    email VARCHAR(150),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- About Us
CREATE TABLE IF NOT EXISTS about_us (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    photo VARCHAR(255), -- URL atau path foto
    bio TEXT,
    history TEXT,
    social_links JSON, -- Changed to JSON for better structure
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Programs
CREATE TABLE IF NOT EXISTS programs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    estimated_duration VARCHAR(50), -- e.g., "4 weeks", "2 months"
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_difficulty (difficulty_level)
);

-- Modules (pdf/jurnal)
CREATE TABLE IF NOT EXISTS modules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    file_path VARCHAR(500), -- Increased length for long URLs
    module_order INT DEFAULT 1,
    estimated_duration VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_modules_program FOREIGN KEY (program_id) REFERENCES programs(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_program_order (program_id, module_order),
    INDEX idx_title (title)
);

-- Online Courses (YouTube link)
CREATE TABLE IF NOT EXISTS online_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    youtube_link VARCHAR(500), -- Increased length for long URLs
    course_order INT DEFAULT 1,
    duration VARCHAR(50), -- e.g., "45 minutes"
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_courses_program FOREIGN KEY (program_id) REFERENCES programs(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_program_order (program_id, course_order),
    INDEX idx_title (title)
);

-- Certifications (hanya laporan statis)
CREATE TABLE IF NOT EXISTS certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    certificate_name VARCHAR(150) NOT NULL,
    description TEXT,
    requirements TEXT, -- What's needed to earn the certificate
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_cert_program FOREIGN KEY (program_id) REFERENCES programs(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_program (program_id)
);

-- Forums
CREATE TABLE IF NOT EXISTS forums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title)
);

-- Posts (pertanyaan user di forum)
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    forum_id INT NOT NULL,
    user_id INT,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    is_solved BOOLEAN DEFAULT FALSE,
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_posts_forum FOREIGN KEY (forum_id) REFERENCES forums(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_posts_user FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX idx_forum_created (forum_id, created_at DESC),
    INDEX idx_user (user_id),
    INDEX idx_title (title),
    FULLTEXT idx_content_search (title, content)
);

-- Comments (jawaban user lain)
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT,
    content TEXT NOT NULL,
    is_accepted BOOLEAN DEFAULT FALSE, -- For marking best answer
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_comments_post FOREIGN KEY (post_id) REFERENCES posts(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX idx_post_created (post_id, created_at),
    INDEX idx_user (user_id)
);

-- Community (link sosial media)
CREATE TABLE IF NOT EXISTS community_links (
    id INT AUTO_INCREMENT PRIMARY KEY,
    platform VARCHAR(100) NOT NULL,
    link VARCHAR(500) NOT NULL, -- Increased length
    icon_class VARCHAR(100), -- For FontAwesome or similar icons
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_platform (platform),
    INDEX idx_order (display_order)
);

-- Documentaries (seperti w3schools)
CREATE TABLE IF NOT EXISTS documentaries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    code_example TEXT,
    external_link VARCHAR(500), -- Link to external resource
    difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_difficulty (difficulty_level)
);

-- Roadmaps (langkah belajar sesuai karir)
CREATE TABLE IF NOT EXISTS roadmaps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    career_path VARCHAR(150) NOT NULL,
    description TEXT,
    steps JSON, -- Changed to JSON for better structure
    estimated_timeline VARCHAR(100), -- e.g., "6-12 months"
    difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_career_path (career_path),
    INDEX idx_difficulty (difficulty_level)
);

-- ========================
-- Sample Data with Improvements
-- ========================

-- Users (guest)
INSERT INTO users (name, email) VALUES
('Andi Guest', 'andi.guest@example.com'),
('Siti Learner', 'siti.learner@example.com'),
('Budi Dev', 'budi.dev@example.com'),
('Rina Student', 'rina.student@example.com'),
('Agus Mentor', 'agus.mentor@example.com'),
('Dewi Junior', 'dewi.junior@example.com'),
('Fajar Expert', 'fajar.expert@example.com'),
('Lina Contributor', 'lina.contributor@example.com'),
('Toni Helper', 'toni.helper@example.com'),
('Maya Researcher', 'maya.researcher@example.com');

-- Contact Us
INSERT INTO contacts (phone, whatsapp, email, is_primary) VALUES
('085822112870', '085822112870', 'bebleblablibub@gmail.com', TRUE),
('081234567890', '081234567890', 'contact@onlinelearning.example', FALSE);

-- About Us with JSON social links
INSERT INTO about_us (name, photo, bio, history, social_links) VALUES
(
    'Belva Pranama Sriwibowo',
    'https://avatars.githubusercontent.com/u/9919?s=280&v=4',
    'Seorang developer yang membangun platform pembelajaran online gratis.',
    'Website ini dibuat sebagai wadah berbagi ilmu pemrograman agar semua orang bisa belajar tanpa hambatan biaya.',
    JSON_OBJECT(
        'github', 'https://github.com/belpythons',
        'linkedin', 'https://www.linkedin.com/in/belva-pranama-01048a346/'
    )
),
(
    'Tim EduTech Open',
    'https://via.placeholder.com/200',
    'Kami tim yang berdedikasi membuat materi pembelajaran yang mudah diakses.',
    'Dibentuk untuk menyebarkan ilmu dan kolaborasi komunitas.',
    JSON_OBJECT(
        'twitter', 'https://twitter.com/edutechopen',
        'instagram', 'https://instagram.com/edutechopen'
    )
);

-- Programs with additional fields
INSERT INTO programs (title, description, difficulty_level, estimated_duration) VALUES
('Web Development Bootcamp', 'Belajar membuat website dari dasar sampai mahir.', 'Beginner', '8-12 weeks'),
('Python for Data Science', 'Belajar Python untuk analisis data dan machine learning.', 'Intermediate', '6-8 weeks'),
('Frontend Mastery (React)', 'Kuasai HTML/CSS modern dan React untuk membangun antarmuka interaktif.', 'Intermediate', '10-14 weeks'),
('Backend with Node.js', 'Membangun API dan layanan backend menggunakan Node.js dan Express.', 'Intermediate', '8-10 weeks'),
('DevOps Essentials', 'Konsep dasar CI/CD, Docker, dan deployment modern.', 'Advanced', '6-8 weeks'),
('Mobile App Development (React Native)', 'Bangun aplikasi mobile cross-platform dengan React Native.', 'Advanced', '12-16 weeks'),
('Machine Learning Practical', 'Implementasi model ML dasar hingga lanjutan.', 'Advanced', '14-18 weeks'),
('Database Design & SQL', 'Desain database, normalisasi, dan optimasi query SQL.', 'Intermediate', '6-8 weeks'),
('Security Basics for Web', 'Keamanan web: XSS, SQLi, autentikasi, dan best practices.', 'Advanced', '4-6 weeks'),
('UI/UX Design Fundamentals', 'Prinsip desain antarmuka dan pengalaman pengguna.', 'Beginner', '6-8 weeks');

-- Modules with ordering and duration
INSERT INTO modules (program_id, title, file_path, module_order, estimated_duration) VALUES
-- Program 1: Web Dev Bootcamp
(1, 'HTML & CSS Basics', 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics', 1, '1 week'),
(1, 'JavaScript Fundamentals', 'https://eloquentjavascript.net/Eloquent_JavaScript.pdf', 2, '2 weeks'),
(1, 'Responsive Design & Flexbox', 'https://web.dev/learn/design/', 3, '1 week'),
(1, 'Project: Build a Portfolio Site', 'https://www.freecodecamp.org/news/build-portfolio-website-freecodecamp/', 4, '2 weeks'),

-- Program 2: Python for Data Science
(2, 'Python Basics', 'https://docs.python.org/3/tutorial/', 1, '1 week'),
(2, 'Data Analysis with Pandas', 'https://pandas.pydata.org/docs/user_guide/index.html', 2, '2 weeks'),
(2, 'Data Visualization (Matplotlib & Seaborn)', 'https://seaborn.pydata.org/tutorial.html', 3, '1 week'),
(2, 'Project: Analysis Case Study', 'https://jakevdp.github.io/PythonDataScienceHandbook/', 4, '2 weeks'),

-- Program 3: Frontend Mastery (React)
(3, 'Advanced HTML5 & Accessibility', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/', 1, '1 week'),
(3, 'Modern CSS (Grid & Animations)', 'https://css-tricks.com/snippets/css/complete-guide-grid/', 2, '2 weeks'),
(3, 'React Hooks & State Management', 'https://react.dev/learn/hooks-intro', 3, '3 weeks'),
(3, 'Deploying Frontend Apps', 'https://vercel.com/docs', 4, '1 week'),

-- Program 4: Backend Node.js
(4, 'Node.js Fundamentals', 'https://nodejs.org/en/docs/guides', 1, '2 weeks'),
(4, 'Express.js & REST APIs', 'https://expressjs.com/en/starter/basic-routing.html', 2, '2 weeks'),
(4, 'Database Integration (MySQL)', 'https://dev.mysql.com/doc/connector-nodejs/en/', 3, '2 weeks'),
(4, 'Authentication & Security', 'https://owasp.org/www-project-nodejs-goat/', 4, '2 weeks'),

-- Program 5: DevOps Essentials
(5, 'Intro to Docker', 'https://docs.docker.com/get-started/', 1, '1 week'),
(5, 'CI/CD with GitHub Actions', 'https://docs.github.com/en/actions', 2, '2 weeks'),
(5, 'Monitoring & Logging', 'https://prometheus.io/docs/introduction/overview/', 3, '2 weeks'),
(5, 'Infrastructure as Code (Terraform)', 'https://developer.hashicorp.com/terraform/intro', 4, '1 week'),

-- Program 6: React Native
(6, 'React Native Basics', 'https://reactnative.dev/docs/getting-started', 1, '2 weeks'),
(6, 'Navigation & State', 'https://reactnavigation.org/docs/getting-started/', 2, '2 weeks'),
(6, 'Using Native Modules', 'https://reactnative.dev/docs/native-modules-intro', 3, '3 weeks'),
(6, 'Publishing to App Stores', 'https://reactnative.dev/docs/publishing-to-app-store', 4, '1 week'),

-- Program 7: Machine Learning
(7, 'Math for ML (Linear Algebra)', 'https://www.deeplearningbook.org/contents/linear_algebra.html', 1, '2 weeks'),
(7, 'Supervised Learning', 'https://scikit-learn.org/stable/supervised_learning.html', 2, '3 weeks'),
(7, 'Model Evaluation & Tuning', 'https://scikit-learn.org/stable/model_selection.html', 3, '2 weeks'),
(7, 'Project: Build a Classifier', 'https://machinelearningmastery.com/machine-learning-in-python-step-by-step/', 4, '3 weeks'),

-- Program 8: Database Design
(8, 'ER Modeling & Normalization', 'https://cs.stanford.edu/people/widom/cs145/sql-normalization.pdf', 1, '1 week'),
(8, 'Advanced SQL Queries', 'https://www.postgresqltutorial.com/postgresql-advanced-tutorial/', 2, '2 weeks'),
(8, 'Indexing & Performance', 'https://use-the-index-luke.com/', 3, '2 weeks'),
(8, 'Backup & Replication Strategies', 'https://dev.mysql.com/doc/mysql-replication-excerpt/8.0/en/', 4, '1 week'),

-- Program 9: Security Basics
(9, 'Intro to Web Security', 'https://owasp.org/www-project-top-ten/', 1, '1 week'),
(9, 'Preventing XSS & CSRF', 'https://portswigger.net/web-security/cross-site-scripting', 2, '1 week'),
(9, 'Secure Authentication', 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', 3, '1 week'),
(9, 'Security Testing Tools', 'https://www.kali.org/tools/', 4, '1 week'),

-- Program 10: UI/UX
(10, 'Design Principles', 'https://lawsofux.com/', 1, '1 week'),
(10, 'Wireframing & Prototyping', 'https://www.figma.com/resources/learn-design/wireframing/', 2, '2 weeks'),
(10, 'Design Systems', 'https://material.io/design', 3, '2 weeks'),
(10, 'Usability Testing', 'https://www.nngroup.com/articles/usability-testing-101/', 4, '1 week');

-- Online Courses with ordering and duration
INSERT INTO online_courses (program_id, title, youtube_link, course_order, duration) VALUES
(1, 'Intro to HTML & CSS', 'https://www.youtube.com/watch?v=UB1O30fR-EE', 1, '45 minutes'),
(1, 'JavaScript Crash Course', 'https://www.youtube.com/watch?v=hdI2bqOjy3c', 2, '90 minutes'),
(1, 'Deploying Static Sites', 'https://www.youtube.com/watch?v=GfM1wWzJrT8', 3, '30 minutes'),

(2, 'Python for Beginners', 'https://www.youtube.com/watch?v=rfscVS0vtbw', 1, '120 minutes'),
(2, 'Data Science Full Course', 'https://www.youtube.com/watch?v=ua-CiDNNj30', 2, '180 minutes'),

(3, 'React JS Tutorial', 'https://www.youtube.com/watch?v=Ke90Tje7VS0', 1, '150 minutes'),
(3, 'Advanced React Patterns', 'https://www.youtube.com/watch?v=dpw9EHDh2bM', 2, '90 minutes'),

(4, 'Node.js Crash Course', 'https://www.youtube.com/watch?v=TlB_eWDSMt4', 1, '120 minutes'),
(4, 'Building REST APIs', 'https://www.youtube.com/watch?v=pKd0Rpw7O48', 2, '150 minutes'),

(5, 'Docker Tutorial', 'https://www.youtube.com/watch?v=9zUHg7xjIqQ', 1, '90 minutes'),
(5, 'CI/CD Concepts', 'https://www.youtube.com/watch?v=sX7nd5F9YJg', 2, '75 minutes'),

(6, 'React Native for Beginners', 'https://www.youtube.com/watch?v=Hf4MJH0jDb4', 1, '180 minutes'),
(6, 'React Native Navigation', 'https://www.youtube.com/watch?v=hkHkG0T1bQw', 2, '60 minutes'),

(7, 'Machine Learning Basics', 'https://www.youtube.com/watch?v=Gv9_4yMHFhI', 1, '120 minutes'),
(7, 'Deep Learning Overview', 'https://www.youtube.com/watch?v=aircAruvnKk', 2, '90 minutes'),

(8, 'SQL Tutorial - Full Course', 'https://www.youtube.com/watch?v=HXV3zeQKqGY', 1, '240 minutes'),
(8, 'Database Design Best Practices', 'https://www.youtube.com/watch?v=ztHopE5Wnpc', 2, '75 minutes'),

(9, 'Web Security Crash Course', 'https://www.youtube.com/watch?v=5QF7zB0hjUY', 1, '90 minutes'),
(9, 'OWASP Top 10 Explained', 'https://www.youtube.com/watch?v=3-ntzS28pRA', 2, '60 minutes'),

(10, 'Intro to UI/UX Design', 'https://www.youtube.com/watch?v=9Q5lIOo5i9w', 1, '75 minutes'),
(10, 'Figma Tutorial for Beginners', 'https://www.youtube.com/watch?v=4W4LvJnNegI', 2, '90 minutes');

-- Certifications with requirements
INSERT INTO certifications (program_id, certificate_name, description, requirements) VALUES
(1, 'Web Development Certificate', 'Sertifikat penyelesaian bootcamp Web Development.', 'Selesaikan semua modul dan buat 1 project portfolio'),
(2, 'Data Science Certificate', 'Sertifikat penyelesaian bootcamp Python for Data Science.', 'Selesaikan semua modul dan analisis 1 dataset'),
(3, 'Frontend Mastery Certificate', 'Sertifikat penyelesaian Frontend Mastery.', 'Buat aplikasi React dengan state management'),
(4, 'Backend Node.js Certificate', 'Sertifikat penyelesaian Backend with Node.js.', 'Deploy API dengan authentication'),
(5, 'DevOps Essentials Certificate', 'Sertifikat penyelesaian DevOps Essentials.', 'Setup CI/CD pipeline untuk 1 project'),
(6, 'React Native Certificate', 'Sertifikat penyelesaian Mobile App Development.', 'Publish 1 app ke Play Store atau App Store'),
(7, 'Machine Learning Certificate', 'Sertifikat penyelesaian Machine Learning Practical.', 'Deploy 1 model ML dengan akurasi >80%'),
(8, 'Database Design Certificate', 'Sertifikat penyelesaian Database Design & SQL.', 'Design dan optimize 1 database schema'),
(9, 'Web Security Certificate', 'Sertifikat penyelesaian Security Basics for Web.', 'Audit keamanan 1 web application'),
(10, 'UI/UX Certificate', 'Sertifikat penyelesaian UI/UX Design Fundamentals.', 'Complete user research dan prototype 1 app');

-- Forums
INSERT INTO forums (title, description) VALUES
('Belajar Web Development', 'Forum diskusi untuk materi Web Development.'),
('Belajar Data Science', 'Forum diskusi untuk materi Data Science.'),
('Frontend Discussion', 'Diskusi khusus frontend: React, CSS, performance.'),
('Backend & API', 'Membahas best practice backend dan API design.'),
('DevOps & Deployment', 'Praktik CI/CD, Docker, hosting.'),
('Design & UX', 'Diskusi tentang UI/UX dan prototyping.');

-- Posts
INSERT INTO posts (forum_id, user_id, title, content, is_solved) VALUES
(1, 1, 'Bagaimana cara membuat layout responsif?', 'Saya bingung menggunakan CSS Grid dan Flexbox. Ada tips?', FALSE),
(2, 2, 'Cara install library Pandas?', 'Saya baru belajar Python. Bagaimana cara install Pandas di laptop saya?', TRUE),
(3, 3, 'State management antara Redux dan Context', 'Kapan sebaiknya memakai Redux vs Context API?', FALSE),
(4, 5, 'Error 500 pada API saya', 'Saya deploy API tapi sering kena 500, bagaimana debugging terbaik?', TRUE),
(5, 6, 'Pipeline CI gagal di langkah test', 'Apakah ada langkah debugging untuk pipeline CI?', FALSE),
(6, 7, 'Cara melakukan usability testing', 'Bagaimana cara budget-friendly menguji usability?', TRUE),
(1, 8, 'Mengenal BEM untuk CSS', 'Apakah BEM masih relevan untuk proyek kecil?', FALSE),
(3, 9, 'Optimasi render React', 'Tips mengurangi rerender di komponen kompleks.', FALSE),
(4, 10, 'Rate limiting di API', 'Bagaimana menerapkan rate limiting sederhana?', TRUE),
(2, 4, 'Feature engineering ide', 'Saran fitur apa yang baik untuk dataset kecil?', FALSE),
(1, 2, 'Form validation best practice', 'Client-side vs server-side validation, apa yang wajib?', TRUE),
(5, 1, 'Monitoring app setelah deploy', 'Tools sederhana untuk monitoring aplikasi gratis?', FALSE);

-- Comments with accepted answers
INSERT INTO comments (post_id, user_id, content, is_accepted) VALUES
(1, 3, 'Gunakan CSS Flexbox untuk layout sederhana, dan Grid untuk layout kompleks.', FALSE),
(1, 5, 'Buat mobile-first, gunakan media queries berdasarkan breakpoint ponsel.', TRUE),
(2, 1, 'Ketik "pip install pandas" di terminal. Pastikan Python dan pip sudah terinstall.', TRUE),
(3, 4, 'Redux cocok untuk app besar, Context cukup untuk state yang tidak sering berubah.', FALSE),
(4, 6, 'Cek logs di server dan tambahkan middleware error handler untuk detail stacktrace.', TRUE),
(5, 2, 'Jalankan test lokal dulu lalu re-run job pipeline dengan debug enabled.', FALSE),
(6, 8, 'Lakukan remote moderated testing dengan teman/keluarga, rekam sesi untuk catatan.', TRUE),
(7, 3, 'BEM membantu konsistensi tetapi terkadang verbose untuk proyek kecil.', FALSE),
(8, 5, 'Gunakan memoization (React.memo, useMemo) dan hindari inline functions.', FALSE),
(9, 7, 'Gunakan express-rate-limit atau middleware serupa.', TRUE),
(10, 9, 'Coba teknik feature selection sederhana lalu cross-validation.', FALSE),
(11, 6, 'Validasi sisi klien untuk UX, selalu validasi sisi server untuk keamanan.', TRUE),
(12, 4, 'Gunakan free tier dari services seperti Grafana Cloud atau Prometheus + Grafana.', FALSE);

-- Community Links with display order and icons
INSERT INTO community_links (platform, link, icon_class, display_order) VALUES
('Telegram Group', 'https://t.me/joinchat/AAAAAE7yNnexample', 'fab fa-telegram', 1),
('Discord Server', 'https://discord.gg/example', 'fab fa-discord', 2),
('WhatsApp Group', 'https://chat.whatsapp.com/example', 'fab fa-whatsapp', 3),
('Youtube Channel', 'https://www.youtube.com/channel/example', 'fab fa-youtube', 4),
('Twitter', 'https://twitter.com/onlinelearning_example', 'fab fa-twitter', 5);

-- Documentaries with improved structure
INSERT INTO documentaries (title, description, code_example, external_link, difficulty_level) VALUES
('HTML Tutorial', 'Panduan lengkap HTML dari dasar hingga lanjutan', '<h1>Hello World</h1>', 'https://www.w3schools.com/html/', 'Beginner'),
('CSS Tutorial', 'Styling web dengan CSS modern', '.container { display: flex; }', 'https://www.w3schools.com/css/', 'Beginner'),
('JavaScript Tutorial', 'JavaScript dari dasar hingga ES6+', 'const greeting = "Hello World";', 'https://www.w3schools.com/js/', 'Intermediate'),
('Python Tutorial', 'Pemrograman Python untuk pemula', 'print("Hello World")', 'https://www.w3schools.com/python/', 'Beginner'),
('SQL Tutorial', 'Database queries dan management', 'SELECT * FROM users;', 'https://www.w3schools.com/sql/', 'Intermediate'),
('Docker Tutorial', 'Containerization dengan Docker', 'FROM node:alpine', 'https://docs.docker.com/get-started/', 'Advanced');

-- Roadmaps with JSON steps structure
INSERT INTO roadmaps (career_path, description, steps, estimated_timeline, difficulty_level) VALUES
(
    'Web Developer',
    'Jalur karir lengkap menjadi web developer fullstack',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'HTML & CSS', 'duration', '2-4 weeks'),
        JSON_OBJECT('step', 2, 'title', 'JavaScript', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Framework (React/Vue)', 'duration', '6-8 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Backend (Node.js)', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Database (MySQL/MongoDB)', 'duration', '3-4 weeks')
    ),
    '6-12 months',
    'Beginner'
),
(
    'Frontend Developer',
    'Spesialisasi dalam pengembangan antarmuka pengguna',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'HTML/CSS', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 2, 'title', 'JavaScript', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 3, 'title', 'React/Vue', 'duration', '6-8 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Performance Optimization', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Accessibility', 'duration', '2-3 weeks')
    ),
    '4-8 months',
    'Beginner'
),
(
    'Backend Developer',
    'Fokus pada pengembangan server-side dan API',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'HTTP & REST', 'duration', '1-2 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Node.js/Express', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Databases', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Caching', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Scaling', 'duration', '3-4 weeks')
    ),
    '4-8 months',
    'Intermediate'
),
(
    'Fullstack Developer',
    'Kombinasi frontend dan backend development',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'Frontend dasar', 'duration', '6-8 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Backend dasar', 'duration', '6-8 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Deployment', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 4, 'title', 'DevOps dasar', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Project portfolio', 'duration', '4-6 weeks')
    ),
    '8-12 months',
    'Intermediate'
),
(
    'Data Scientist',
    'Analisis data dan machine learning',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'Python', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Pandas/Numpy', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Visualization', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Machine Learning', 'duration', '8-12 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Model Deployment', 'duration', '3-4 weeks')
    ),
    '8-14 months',
    'Intermediate'
),
(
    'DevOps Engineer',
    'Otomatisasi deployment dan infrastruktur',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'Linux', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Containers', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 3, 'title', 'CI/CD', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Monitoring', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 5, 'title', 'Infrastructure as Code', 'duration', '4-6 weeks')
    ),
    '6-10 months',
    'Advanced'
),
(
    'Mobile Developer',
    'Pengembangan aplikasi mobile cross-platform',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'JavaScript/React Native', 'duration', '6-8 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Native Modules', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Performance', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 4, 'title', 'Publishing', 'duration', '2-3 weeks')
    ),
    '4-8 months',
    'Intermediate'
),
(
    'UI/UX Designer',
    'Desain antarmuka dan pengalaman pengguna',
    JSON_ARRAY(
        JSON_OBJECT('step', 1, 'title', 'Design Principles', 'duration', '2-3 weeks'),
        JSON_OBJECT('step', 2, 'title', 'Wireframing', 'duration', '3-4 weeks'),
        JSON_OBJECT('step', 3, 'title', 'Prototyping', 'duration', '4-6 weeks'),
        JSON_OBJECT('step', 4, 'title', 'User Testing', 'duration', '3-4 weeks')
    ),
    '4-8 months',
    'Beginner'
);

-- ========================
-- Additional Useful Queries for Development
-- ========================

-- Query to get program with all modules and courses
/*
SELECT 
    p.title as program_title,
    p.description,
    p.difficulty_level,
    p.estimated_duration,
    m.title as module_title,
    m.module_order,
    oc.title as course_title,
    oc.course_order
FROM programs p
LEFT JOIN modules m ON p.id = m.program_id
LEFT JOIN online_courses oc ON p.id = oc.program_id
WHERE p.is_active = TRUE
ORDER BY p.id, m.module_order, oc.course_order;
*/

-- Query to get forum posts with comments count
/*
SELECT 
    p.title,
    p.content,
    u.name as author,
    p.created_at,
    p.is_solved,
    COUNT(c.id) as comment_count
FROM posts p
LEFT JOIN users u ON p.user_id = u.id
LEFT JOIN comments c ON p.id = c.post_id
GROUP BY p.id
ORDER BY p.created_at DESC;
*/

-- Query to get roadmap steps in proper format
/*
SELECT 
    career_path,
    description,
    estimated_timeline,
    difficulty_level,
    JSON_PRETTY(steps) as roadmap_steps
FROM roadmaps
WHERE is_active = TRUE
ORDER BY difficulty_level, career_path;
*/

-- EOF
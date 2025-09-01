# Online Learning Website

A comprehensive online learning platform built with React.js, Tailwind CSS, and Node.js that provides free programming courses, structured roadmaps, and community features.

## 🚀 Features

### 🎓 Learning Management
- **Free Programs**: 10+ comprehensive programming courses
- **Structured Roadmaps**: Career-oriented learning paths
- **Progress Tracking**: Local storage-based progress monitoring
- **Digital Certificates**: Free certificates upon program completion
- **Interactive Content**: Mix of modules, videos, and practical exercises

### 🌟 User Experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Clean UI**: Minimalist design inspired by programmerzamannow.com
- **Font Awesome Icons**: Consistent iconography throughout
- **Loading States**: Skeleton screens and loading spinners
- **Error Handling**: User-friendly error messages with retry options

### 🤝 Community Features
- **Discussion Forum**: Community-driven Q&A platform
- **Guest System**: No authentication required - accessible to everyone
- **Social Integration**: Links to various social media platforms (GitHub, LinkedIn)
- **Community Links**: Telegram, Discord, WhatsApp groups
- **Team Profiles**: Developer profiles with social media links

### 📚 Content Categories
- Web Development (Frontend, Backend, Fullstack)
- Data Science & Machine Learning
- Mobile Development
- DevOps & Infrastructure
- Cybersecurity
- UI/UX Design

## 🛠️ Tech Stack

### Frontend
- **React.js** - Component-based UI framework
- **React Router Dom** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library (including brand icons for social media)
- **Axios** - HTTP client for API calls
- **Vite** - Build tool and development server

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **CORS** - Cross-origin resource sharing

### Database Structure
- `programs` - Learning programs
- `modules` - Course modules with PDF resources
- `online_courses` - YouTube video content
- `certifications` - Certificate information
- `roadmaps` - Career path guides
- `forums` - Discussion categories
- `posts` & `comments` - Community discussions
- `documentaries` - External resource links
- `about_us` - Platform information with JSON-formatted social media links
- `contacts` - Contact information

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL database
- Git

### Backend Setup
1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   # Create .env file with:
   PORT=4000
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=course
   ```

4. Import database:
   ```bash
   # Import the course.sql file into your MySQL database
   mysql -u your_username -p course < client/course.sql
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   # Create .env file with:
   VITE_API_BASE_URL=http://localhost:4000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## 🎯 Usage

### For Learners
1. **Browse Programs**: Explore available courses on the Programs page
2. **Follow Roadmaps**: Choose a career path and follow the structured learning journey
3. **Track Progress**: Your progress is automatically saved locally
4. **Earn Certificates**: Complete programs to generate free certificates
5. **Join Discussions**: Participate in community forums for help and networking

### For Administrators
- Add new programs through the database
- Update course content and resources
- Manage community discussions
- Monitor platform analytics

## 📱 Pages & Features

### 🏠 Homepage
- Hero section with call-to-action
- Featured programs and roadmaps
- Platform statistics
- User testimonials
- Key features overview

### 📖 Programs Page
- Complete course catalog
- Search and filter functionality
- Category-based browsing
- Detailed program information
- Progress indicators

### 🗺️ Roadmap Page
- Career path visualization
- Step-by-step learning guides
- Category filtering
- Progress tracking
- Industry-relevant skills

### ℹ️ About Page
- Platform mission and vision
- Team information with GitHub and LinkedIn integration
- Company timeline
- Contact details
- Social media links with Font Awesome icons

### 💬 Forum (Future)
- Discussion categories
- Question and answer format
- Community-driven content
- Search functionality
- User interactions

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones (#3b82f6, #2563eb, #1d4ed8)
- **Secondary**: Navy tones (#334e68, #243b53, #102a43)
- **Accent**: Green, Orange, Red for different states
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Hierarchy**: Clear heading and body text distinction
- **Responsive**: Scales appropriately across devices

### Components
- Reusable UI components
- Consistent spacing and layout
- Hover effects and transitions
- Loading and error states

## 🚀 Deployment

### Production Build
1. Build the frontend:
   ```bash
   cd client && npm run build
   ```

2. Configure production environment variables
3. Deploy backend to your preferred hosting service
4. Deploy frontend build files to CDN or static hosting
5. Update API endpoints for production

### Environment Variables
- `VITE_API_BASE_URL`: Backend API URL
- `PORT`: Server port (default: 4000)
- Database credentials

## 🤝 Contributing

We welcome contributions to improve the platform! Here's how you can help:

### Areas for Contribution
- Add new course content
- Improve UI/UX design
- Add new features (forum, user profiles, etc.)
- Fix bugs and optimize performance
- Write documentation and tutorials

### Development Process
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License. Feel free to use, modify, and distribute according to the license terms.

## 📞 Support & Contact

- **Email**: bebleblablibub@gmail.com
- **WhatsApp**: 085822112870
- **Location**: Indonesia

## 🎯 Future Roadmap

### Implemented Features
- **Social Media Integration**: GitHub and LinkedIn links for team members
- **Enhanced About Page**: Improved team information display

### Planned Features
- **User Authentication**: Optional user accounts
- **Advanced Progress Tracking**: Detailed analytics
- **Interactive Exercises**: Code challenges and quizzes
- **Mobile App**: React Native mobile application
- **API Integration**: Third-party learning resources
- **AI Recommendations**: Personalized learning paths

### Content Expansion
- More programming languages
- Advanced topics and specializations
- Industry certifications
- Live workshops and webinars

---

Built with ❤️ for the Indonesian developer community and learners worldwide.

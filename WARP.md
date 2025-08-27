# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Quick Start
```powershell
# Start both frontend and backend servers
.\start-dev.ps1

# Alternative: Start servers separately
# Backend (from server directory)
cd server && npm run dev

# Frontend (from client directory)  
cd client && npm run dev
```

### Build & Development
```bash
# Frontend development server
cd client && npm run dev        # Starts on http://localhost:5173

# Frontend build
cd client && npm run build      # Production build
cd client && npm run preview    # Preview production build

# Backend development server  
cd server && npm run dev        # Starts on http://localhost:4000

# Linting
cd client && npm run lint       # ESLint for React code
```

### Database Operations
```bash
# Test database connection
cd server && node test-connection.js

# Import database schema
mysql -u root -p course < database/schema.sql

# Import seed data
mysql -u root -p course < database/seed-data.sql

# Alternative: Import from client directory
mysql -u root -p course < client/course.sql
```

### Testing API
- Visit `/api-test` route in the frontend for API connectivity testing
- Backend health check: `GET http://localhost:4000/api/health`
- Postman collection available at `server/online_learning_api.postman_collection.json`

## Architecture Overview

### Monorepo Structure
```
/client         # React frontend (Vite + Tailwind)
/server         # Express.js backend API
/database       # MySQL schema and seed files
/               # Development scripts
```

### Frontend Architecture (React + Vite)
- **Routing**: React Router Dom with client-side routing
- **Styling**: Tailwind CSS with custom color palette (primary blues, navy tones)
- **State Management**: Custom hooks (`useApi`, `usePaginatedApi`) with local state
- **API Integration**: Axios with interceptors and centralized service layer
- **Progress Tracking**: Local storage based (no authentication required)
- **Components**: Modular structure with reusable UI components

### Backend Architecture (Express.js + MySQL)
- **Database**: MySQL with connection pooling (mysql2/promise)
- **API Structure**: RESTful endpoints organized by domain:
  - `/api/programs` - Learning programs and modules
  - `/api/roadmaps` - Career path guides  
  - `/api/forums` - Discussion categories
  - `/api/posts` & `/api/comments` - Community discussions
  - `/api/about` & `/api/contacts` - Platform information
  - `/api/documentaries` - External resource links
  - `/api/community` - Social platform links
- **Error Handling**: Centralized error handling with user-friendly messages
- **Environment**: Dotenv configuration for database credentials

### Database Schema
Core entities with foreign key relationships:
- **programs** ←→ **modules** ←→ **online_courses** ←→ **certifications**  
- **roadmaps** ←→ **roadmap_steps**
- **forums** ←→ **posts** ←→ **comments** (with **users**)
- **about**, **contacts**, **documentaries**, **community_links** (content tables)

### Key Features
- **Guest System**: No authentication required - fully accessible platform
- **Progress Tracking**: Client-side progress storage using localStorage
- **Certificate Generation**: Free digital certificates upon program completion  
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Community Forum**: Discussion platform for learning support
- **Multi-modal Content**: PDFs, YouTube videos, external resources

## Development Notes

### Environment Setup
- **Node.js**: v16+ required
- **MySQL**: Local database server required
- **Ports**: Frontend (5173), Backend (4000), MySQL (3306)

### Configuration Files
- `client/.env` - Frontend environment (VITE_API_BASE_URL)
- `server/.env` - Backend environment (DB credentials, PORT)
- `client/vite.config.js` - Vite configuration
- `client/tailwind.config.js` - Tailwind with custom theme

### Code Patterns
- **Custom Hooks**: `useApi()` for data fetching with loading/error states
- **Service Layer**: Centralized API calls in `client/src/services/apiService.js`
- **Component Structure**: Layout wrapper with page-specific components
- **Error Boundaries**: User-friendly error messages with retry options
- **Loading States**: Skeleton screens and spinners for better UX

### Common Development Tasks

**Add New API Endpoint:**
1. Create route handler in `server/src/routes/`
2. Import and register in `server/index.js` 
3. Add database queries using the connection pool
4. Add API service method in `client/src/services/apiService.js`
5. Use in React components with `useApi()` hook

**Add New Database Table:**
1. Update `database/schema.sql` 
2. Create corresponding route handlers
3. Add seed data in `database/seed-data.sql`
4. Test with `node server/test-connection.js`

**Add New React Page:**
1. Create component in `client/src/pages/`
2. Add route in `client/src/App.jsx`
3. Add navigation link in `client/src/components/layout/Navbar.jsx`
4. Implement using layout wrapper and common components

### Troubleshooting
- **Database Connection Issues**: Check MySQL service running, verify credentials in `.env`
- **CORS Issues**: Backend already configured for cross-origin requests
- **Port Conflicts**: Default ports are 4000 (backend) and 5173 (frontend)
- **Build Issues**: Ensure all dependencies installed with `npm install`

The platform serves the Indonesian developer community with free programming education, structured learning paths, and community-driven support.

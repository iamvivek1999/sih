# PM Internship Scheme - AI-Powered Matchmaking System

A comprehensive full-stack web-based system for the PM Internship Scheme featuring an AI-powered internship matchmaking engine that automates the matching of students with industry internship opportunities.

## 🚀 Quick Start for VS Code Users

**New to this project?** See [VSCODE_SETUP.md](VSCODE_SETUP.md) for a complete VS Code setup guide.

**Quick commands:**
```powershell
# Setup project
.\setup.ps1

# Setup database (requires PostgreSQL)
.\setup-database.ps1

# Start development
.\start-dev.ps1
```

## 🎯 Features

### Core Functionality
- **AI-Powered Matchmaking**: Intelligent matching based on skills, qualifications, location preferences, sector interests, and affirmative action
- **Multi-Role System**: Separate interfaces for Students, Industries, and Admins
- **Fair Allocation**: Affirmative action support for rural/aspirational districts and social categories
- **Real-time Recommendations**: AI-driven suggestions with confidence scores

### Student Features
- Profile management with skills, education, and preferences
- AI-powered internship recommendations
- Application tracking and status updates
- Dashboard with personalized insights

### Industry Features
- Internship posting with detailed requirements
- AI-suggested candidate rankings
- Application management and selection process
- Capacity and eligibility tracking

### Admin Features
- Comprehensive dashboard with allocation statistics
- Fairness and affirmative action reports
- Data export capabilities (CSV/PDF)
- System monitoring and analytics

## 🛠 Tech Stack

### Frontend
- **React** with modern hooks and context
- **TailwindCSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation

### Backend
- **Node.js** with Express framework
- **PostgreSQL** database
- **Sequelize ORM** for database management
- **JWT** authentication with bcrypt

### AI/ML Service
- **Python Flask** microservice
- **scikit-learn** for machine learning
- **pandas** for data processing
- **sentence-transformers** for embeddings

### Infrastructure
- **Docker** and **Docker Compose** for containerization
- **AWS EC2** for backend/AI deployment
- **AWS RDS** for database
- **Vercel/Netlify** for frontend deployment

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Docker and Docker Compose
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pm-internship-system
   ```

2. **Install dependencies**
   ```bash
   npm run setup
   ```

3. **Set up environment variables**
   ```bash
   # Copy environment files
   cp server/env.example server/.env
   cp ai-service/.env.example ai-service/.env
   
   # Edit with your configuration
   nano server/.env
   nano ai-service/.env
   ```

4. **Start with Docker Compose**
   ```bash
   docker-compose up --build
   ```

5. **Seed the database (in a new terminal)**
   ```bash
   docker-compose exec backend node scripts/runSeed.js
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - AI Service: http://localhost:5001
   - Database: localhost:5432

### Manual Setup (Alternative)

1. **Start PostgreSQL**
   ```bash
   # Using Docker
   docker run --name pm-postgres -e POSTGRES_PASSWORD=password123 -p 5432:5432 -d postgres:15
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   npm run migrate
   npm run seed
   npm run dev
   ```

3. **Setup AI Service**
   ```bash
   cd ai-service
   pip install -r requirements.txt
   python app.py
   ```

4. **Setup Frontend**
   ```bash
   cd client
   npm install
   npm run dev
   ```

## 📊 Database Schema

### Core Tables
- **Users**: Authentication and role management
- **Students**: Student profiles and preferences
- **Industries**: Industry information and sectors
- **Internships**: Internship postings and requirements
- **Applications**: Student applications and status
- **AI_Matches**: AI-generated matching scores

## 🔌 API Documentation

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Student Endpoints
- `GET /student/profile/:id` - Get student profile
- `POST /student/profile` - Create/update profile
- `GET /student/recommendations/:id` - Get AI recommendations
- `POST /student/apply/:internshipId` - Apply for internship

### Industry Endpoints
- `POST /industry/internship` - Post new internship
- `GET /industry/internships/:id` - Get industry internships
- `GET /industry/candidates/:internshipId` - Get AI-suggested candidates

### Admin Endpoints
- `GET /admin/reports` - Get allocation reports
- `GET /admin/allocation-stats` - Get allocation statistics

### AI Engine Endpoints
- `POST /matchmake` - Generate AI recommendations

## 🤖 AI Matchmaking Algorithm

The AI engine uses multiple factors for matching:

1. **Skill Similarity**: Cosine similarity between student skills and internship requirements
2. **Location Preference**: Geographic proximity matching
3. **Sector Interest**: Alignment with student's sector preferences
4. **Affirmative Action**: Priority boost for rural areas and social categories
5. **Past Participation**: Filter based on previous internship history
6. **Capacity Check**: Ensure internship capacity constraints

## 🧪 Testing

### Backend Tests
```bash
cd server
npm test
```

### AI Service Tests
```bash
cd ai-service
python -m pytest
```

### Frontend Tests
```bash
cd client
npm test
```

## 📈 Deployment

### AWS Deployment
1. **EC2 Setup**: Deploy backend and AI services
2. **RDS Setup**: Configure PostgreSQL database
3. **Frontend**: Deploy to Vercel or Netlify

### Environment Variables
```bash
# Backend
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-jwt-secret
NODE_ENV=production

# AI Service
FLASK_ENV=production
BACKEND_URL=http://your-backend-url
```

## 📝 Seed Data

The system includes comprehensive seed data:
- 100+ student profiles with diverse backgrounds
- 25+ industry partners across various sectors
- 50+ internship opportunities
- Realistic skill sets and preferences
- AI-generated matches and recommendations

### Test Accounts

After seeding, you can use these test accounts:

**Admin Account:**
- Email: `admin@pminternship.com`
- Password: `admin123`

**Student Accounts:**
- Email: `firstname.lastname0@example.com` (e.g., `aarav.sharma0@example.com`)
- Password: `password123`

**Industry Accounts:**
- Email: `contact@companyname.com` (e.g., `contact@techcorpsolutions.com`)
- Password: `password123`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for the PM Internship Scheme**

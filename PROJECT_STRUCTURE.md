# PM Internship System - Project Structure

```
pm-internship-system/
├── 📁 client/                          # React Frontend
│   ├── 📁 public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 ui/                  # shadcn/ui components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── label.tsx
│   │   │   │   ├── toast.tsx
│   │   │   │   └── ...
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── ...
│   │   ├── 📁 contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── 📁 pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── NotFound.tsx
│   │   │   ├── 📁 student/
│   │   │   ├── 📁 industry/
│   │   │   └── 📁 admin/
│   │   ├── 📁 services/
│   │   │   └── api.ts
│   │   ├── 📁 types/
│   │   │   └── index.ts
│   │   ├── 📁 lib/
│   │   │   └── utils.ts
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── postcss.config.js
│   └── Dockerfile
├── 📁 server/                          # Node.js Backend
│   ├── 📁 config/
│   │   └── database.js
│   ├── 📁 controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── industryController.js
│   │   └── adminController.js
│   ├── 📁 middleware/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── errorHandler.js
│   ├── 📁 models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Industry.js
│   │   ├── Internship.js
│   │   ├── Application.js
│   │   ├── AIMatch.js
│   │   └── index.js
│   ├── 📁 routes/
│   │   ├── auth.js
│   │   ├── student.js
│   │   ├── industry.js
│   │   ├── admin.js
│   │   └── ai.js
│   ├── 📁 scripts/
│   │   ├── seedData.js
│   │   └── runSeed.js
│   ├── 📁 uploads/                     # File uploads directory
│   ├── package.json
│   ├── index.js
│   ├── .sequelizerc
│   ├── env.example
│   └── Dockerfile
├── 📁 ai-service/                      # Python AI Microservice
│   ├── app.py                          # Main Flask application
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
├── 📁 database/
│   └── init.sql                        # Database initialization script
├── 📄 docker-compose.yml               # Docker Compose configuration
├── 📄 package.json                     # Root package.json
├── 📄 README.md                        # Main documentation
├── 📄 DEPLOYMENT.md                    # Deployment guide
├── 📄 API_DOCUMENTATION.md             # API documentation
├── 📄 PROJECT_STRUCTURE.md             # This file
├── 📄 .gitignore
└── 📄 .env.example                     # Root environment example
```

## 🏗️ Architecture Overview

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS with shadcn/ui components
- **State Management**: React Context API
- **HTTP Client**: Axios with interceptors
- **Routing**: React Router v6
- **Build Tool**: Create React App

### Backend (Node.js + Express)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT with bcrypt
- **Validation**: express-validator
- **File Upload**: Multer
- **CORS**: Express CORS middleware

### AI Service (Python + Flask)
- **Framework**: Flask
- **ML Libraries**: scikit-learn, pandas, numpy
- **NLP**: sentence-transformers
- **Database**: psycopg2 for PostgreSQL
- **Processing**: TF-IDF, cosine similarity, embeddings

### Database (PostgreSQL)
- **Engine**: PostgreSQL 15
- **Extensions**: UUID generation
- **Features**: JSONB columns, arrays, full-text search
- **Indexes**: Optimized for common queries

## 🔄 Data Flow

```
Frontend (React) 
    ↓ HTTP/HTTPS
Backend API (Express) 
    ↓ Database queries
PostgreSQL Database
    ↓ AI requests
AI Service (Flask) 
    ↓ ML processing
Recommendation Engine
```

## 🚀 Deployment Architecture

### Development
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Express API   │    │   Flask AI      │
│   (Port 3000)   │◄──►│   (Port 5000)   │◄──►│   (Port 5001)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │   PostgreSQL    │
                       │   (Port 5432)   │
                       └─────────────────┘
```

### Production (AWS)
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Vercel/       │    │   EC2 Instance  │    │   RDS PostgreSQL│
│   Netlify       │◄──►│   (Load Balancer│◄──►│   (Multi-AZ)    │
│   (Frontend)    │    │   + Auto Scale) │    └─────────────────┘
└─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │   AI Service    │
                       │   (EC2/ECS)     │
                       └─────────────────┘
```

## 📊 Database Schema

### Core Tables
- **users**: Authentication and basic user info
- **students**: Student profiles and preferences
- **industries**: Company information
- **internships**: Internship postings
- **applications**: Student applications
- **ai_matches**: AI-generated recommendations

### Relationships
- User → Student (1:1)
- User → Industry (1:1)
- Industry → Internship (1:many)
- Student → Application (1:many)
- Internship → Application (1:many)
- Student → AI Match (1:many)
- Internship → AI Match (1:many)

## 🔐 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcrypt
- Protected routes and middleware

### Data Protection
- Input validation and sanitization
- SQL injection prevention (Sequelize ORM)
- CORS configuration
- Rate limiting
- Environment variable protection

### File Security
- File type validation
- Size limits
- Secure file storage
- Path traversal prevention

## 🧪 Testing Strategy

### Unit Tests
- **Backend**: Jest + Supertest
- **AI Service**: pytest
- **Frontend**: Jest + React Testing Library

### Integration Tests
- API endpoint testing
- Database integration tests
- AI service integration tests

### End-to-End Tests
- User workflow testing
- Cross-browser compatibility
- Performance testing

## 📈 Performance Considerations

### Frontend Optimization
- Code splitting and lazy loading
- Image optimization
- Caching strategies
- Bundle size optimization

### Backend Optimization
- Database query optimization
- Connection pooling
- Caching (Redis)
- API response compression

### AI Service Optimization
- Model caching
- Batch processing
- Async processing
- Resource management

## 🔧 Development Tools

### Code Quality
- ESLint for JavaScript/TypeScript
- Prettier for code formatting
- Husky for git hooks
- Pre-commit checks

### Development Environment
- Docker for containerization
- Docker Compose for orchestration
- Hot reload for development
- Environment variable management

### Monitoring & Debugging
- Application logging
- Error tracking (Sentry)
- Performance monitoring
- Health checks

## 📝 Documentation

- **README.md**: Main project documentation
- **DEPLOYMENT.md**: Production deployment guide
- **API_DOCUMENTATION.md**: Complete API reference
- **PROJECT_STRUCTURE.md**: This file
- **Code Comments**: Inline documentation
- **Type Definitions**: TypeScript interfaces

## 🚀 Future Enhancements

### Planned Features
- Real-time notifications (WebSocket)
- Advanced analytics dashboard
- Mobile application (React Native)
- Machine learning model improvements
- Integration with external job boards

### Scalability Improvements
- Microservices architecture
- Event-driven architecture
- Distributed caching
- Auto-scaling capabilities
- Multi-region deployment

---

This project structure provides a solid foundation for a scalable, maintainable, and feature-rich internship matching system.

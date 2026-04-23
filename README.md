# 🔥 AI-Based Disaster Preparedness and Response Education System

<div align="center">

![Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Java](https://img.shields.io/badge/Java-17-blue)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green)
![Python](https://img.shields.io/badge/Python-3.10+-blue)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)

**A full-stack disaster management platform combining AI-powered risk prediction with comprehensive educational resources.**

[Quick Start](#-quick-start) • [Features](#-features) • [Architecture](#-architecture) • [Documentation](#-documentation)

</div>

---

## 📋 Overview

The Disaster Preparedness and Response Education System (DPRES) is a comprehensive platform that:

- 📚 **Educates** users about disaster preparedness
- 🤖 **Predicts** disaster risks using AI/ML
- 🚨 **Alerts** communities about potential dangers
- 📊 **Monitors** risk levels in real-time
- 👥 **Manages** emergency response coordination

---

## ✨ Features

### 🎓 Education Module
- ✅ Disaster-specific learning modules (Flood, Earthquake, Cyclone, Fire, Pandemic)
- ✅ Interactive quizzes and assessments
- ✅ Video tutorials and training materials
- ✅ Progress tracking and certificates
- ✅ Before/During/After safety guidelines

### 🤖 AI Risk Prediction
- ✅ Machine Learning model (Random Forest)
- ✅ Real-time risk assessment (LOW/MEDIUM/HIGH)
- ✅ Multi-parameter analysis (rainfall, temperature, humidity, wind, water level)
- ✅ 85%+ prediction accuracy
- ✅ Disaster type classification

### 🚨 Emergency Response
- ⏳ One-click emergency mode
- ⏳ Location-based alerts
- ⏳ Nearby hospitals & relief camps
- ⏳ SMS notifications (Twilio)
- ⏳ Emergency contact database

### 📊 Admin Dashboard
- ⏳ User management
- ⏳ Content management (CMS)
- ⏳ Analytics and reporting
- ⏳ Risk monitoring
- ⏳ Alert broadcasting

**Legend:** ✅ Completed | ⏳ In Progress | 📝 Planned

---

## 🏗️ Architecture

```
┌─────────────┐         ┌──────────────┐         ┌────────────┐
│   Frontend  │────────▶│  Spring Boot │────────▶│   MySQL    │
│  HTML/CSS/JS│         │   Backend    │         │  Database  │
└─────────────┘         └──────────────┘         └────────────┘
                              │
                              │ REST API
                              ▼
                        ┌──────────────┐
                        │  AI Service  │
                        │    (Flask)   │
                        │   Python ML  │
                        └──────────────┘
```

### Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Backend** | Java 17, Spring Boot 3.2, Spring Security, JPA |
| **AI/ML** | Python 3.10, Scikit-learn, Flask, Pandas, NumPy |
| **Database** | MySQL 8.0 |
| **Authentication** | JWT (JSON Web Tokens) |
| **APIs** | OpenWeatherMap, Google Maps, Twilio |

---

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Python 3.10+

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/dpres.git
cd dpres
```

2. **Setup Database**
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_data.sql
```

3. **Start Backend**
```bash
cd backend
mvn spring-boot:run
```

4. **Train AI Model**
```bash
cd ai-service
pip install -r requirements.txt
python train_model.py
```

5. **Start AI Service**
```bash
cd ai-service/api
python app.py
```

6. **Open Frontend**
```bash
# Open login.html in your browser
# Or use the quick start script:
.\start.ps1
```

**Default Credentials:**
- Email: `admin@dpres.com`
- Password: `admin123`

---

## 📁 Project Structure

```
shreyas/
├── 📂 backend/                  # Java Spring Boot Application
│   ├── src/main/java/com/dpres/
│   │   ├── controller/         # REST Controllers
│   │   ├── service/            # Business Logic
│   │   ├── repository/         # Data Access
│   │   ├── model/              # Entity Classes
│   │   ├── security/           # JWT & Authentication
│   │   └── config/             # Configuration
│   ├── pom.xml                 # Maven Dependencies
│   └── application.properties  # Configuration
│
├── 📂 ai-service/               # Python AI/ML Service
│   ├── api/
│   │   └── app.py              # Flask API Server
│   ├── models/                 # Trained ML Models
│   ├── data/                   # Training Data
│   ├── train_model.py          # Model Training Script
│   └── requirements.txt        # Python Dependencies
│
├── 📂 database/                 # SQL Scripts
│   ├── schema.sql              # Database Schema
│   └── seed_data.sql           # Sample Data
│
├── 📂 Frontend Files            # Static Web Pages
│   ├── login.html              # Login Page
│   ├── index.html              # Home Page
│   ├── disaster-types.html     # Disaster Information
│   ├── learning-modules.html   # Educational Content
│   ├── emergency-guidelines.html # Emergency Instructions
│   ├── quizzes.html            # Assessments
│   ├── styles.css              # Styling
│   └── auth.js                 # Authentication Logic
│
└── 📄 Documentation
    ├── README.md               # This File
    ├── PROJECT_ROADMAP.md      # Project Plan
    ├── SETUP_GUIDE.md          # Detailed Setup Instructions
    └── LOGIN_GUIDE.md          # Login System Documentation
```

---

## 📡 API Endpoints

### Authentication
```http
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
```

### AI Predictions
```http
POST /api/predict          # Get disaster risk prediction
GET  /api/predict/history  # Historical predictions
```

### Disaster Education
```http
GET  /api/disasters        # List all disasters
GET  /api/disasters/:id    # Get specific disaster info
GET  /api/quiz/:id         # Get quiz for disaster
POST /api/quiz/submit      # Submit quiz answers
```

### Admin (Requires Admin Role)
```http
GET  /api/admin/users      # User management
POST /api/admin/alert      # Send alert notification
GET  /api/admin/analytics  # Dashboard statistics
```

---

## 🗄️ Database Schema

**12 Tables:**
- `users` - User authentication & profiles
- `disaster_education` - Educational content
- `quiz` - Quiz questions
- `user_progress` - Learning progress
- `quiz_attempts` - Quiz submissions
- `risk_data` - AI predictions
- `alerts` - Emergency notifications
- `user_alerts` - User-specific alerts
- `emergency_contacts` - Help resources
- `admin_logs` - System activity
- `weather_data` - Historical weather
- `user_sessions` - JWT tokens

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### AI Model Testing
```bash
cd ai-service
python -m pytest tests/
```

### API Testing
```bash
# Test authentication
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dpres.com","password":"admin123"}'

# Test AI prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"rainfall":150,"temperature":28,"humidity":85,"wind_speed":45,"water_level":5}'
```

---

## 🔐 Security Features

- ✅ BCrypt password encryption
- ✅ JWT-based authentication
- ✅ Role-based access control (RBAC)
- ✅ CORS configuration
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection

---

## 🚀 Deployment

### Docker Deployment (Coming Soon)
```bash
docker-compose up -d
```

### Cloud Deployment Options
- **Backend:** AWS EC2, Railway, Heroku
- **AI Service:** AWS Lambda, Google Cloud Run
- **Frontend:** Vercel, Netlify, GitHub Pages
- **Database:** AWS RDS, Railway

---

## 📈 Roadmap

### Phase 1 (Current)
- [x] Project structure
- [x] Database design
- [x] Authentication system
- [x] AI model training
- [x] Basic UI

### Phase 2 (Next)
- [ ] Complete REST APIs
- [ ] Frontend-backend integration
- [ ] Admin dashboard
- [ ] Email notifications

### Phase 3 (Future)
- [ ] Real-time weather integration
- [ ] SMS alerts (Twilio)
- [ ] Mobile app (React Native)
- [ ] Chatbot integration
- [ ] Multilingual support

---

## 📚 Documentation

- [Setup Guide](SETUP_GUIDE.md) - Detailed installation instructions
- [Project Roadmap](PROJECT_ROADMAP.md) - Development plan
- [Login Guide](LOGIN_GUIDE.md) - Authentication documentation
- [AI Service README](ai-service/README.md) - ML model details

---

## 👥 User Roles

### 1. Citizen/User
- View educational content
- Take quizzes
- Receive alerts
- View risk levels
- Access emergency guidelines

### 2. Admin
- Manage content
- Send notifications
- View analytics
- User management
- System monitoring

### 3. Authority (Future)
- Coordinate rescue operations
- Manage emergency resources
- Send official alerts
- View high-risk areas

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Developer

**Developed by:** Shreyas  
**Project Type:** Full-Stack Disaster Management System  
**Technologies:** Java Spring Boot, Python ML, MySQL, JavaScript  
**Status:** ⚡ Active Development

---

## 📞 Support

For questions or issues:
- 📧 Email: support@dpres.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/dpres/issues)
- 📖 Docs: [Documentation](./docs)

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Built with ❤️ for safer communities**

</div>

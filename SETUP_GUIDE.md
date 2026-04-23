# 🚀 QUICK START GUIDE
## AI-Based Disaster Preparedness System

---

## 📋 PREREQUISITES

Before you begin, ensure you have:

### Required Software
1. **Java 17+** - [Download](https://www.oracle.com/java/technologies/downloads/)
2. **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
3. **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/installer/)
4. **Python 3.10+** - [Download](https://www.python.org/downloads/)
5. **Node.js (Optional)** - For React frontend

### Verify Installations
```powershell
java -version
mvn -version
mysql --version
python --version
```

---

## 🗄️ STEP 1: DATABASE SETUP

### Option A: Using MySQL Workbench (Recommended)
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Run database\schema.sql
4. Run database\seed_data.sql

### Option B: Command Line
```powershell
# Navigate to database folder
cd database

# Login to MySQL
mysql -u root -p

# Run the scripts
source schema.sql
source seed_data.sql

# Verify
SHOW DATABASES;
USE dpres_db;
SHOW TABLES;
```

### Update Database Credentials
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

---

## ☕ STEP 2: BACKEND SETUP (Spring Boot)

### Install Dependencies & Run
```powershell
# Navigate to backend folder
cd backend

# Clean and build project
mvn clean install

# Run the application
mvn spring-boot:run
```

**Backend will start on:** http://localhost:8080

### Test the Backend
```powershell
# Test health endpoint
curl http://localhost:8080/api/auth/test
```

Should return: `"Auth API is working!"`

---

## 🤖 STEP 3: AI SERVICE SETUP (Python)

### Install Dependencies
```powershell
# Navigate to AI service folder
cd ai-service

# Install Python packages
pip install -r requirements.txt
```

### Train the ML Model
```powershell
python train_model.py
```

Expected output:
- Training accuracy: >85%
- Model saved to `models/disaster_risk_model.pkl`

### Start AI API Server
```powershell
cd api
python app.py
```

**AI Service will start on:** http://localhost:5000

### Test AI Service
```powershell
# Health check
curl http://localhost:5000/api/health

# Test prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d "{\"rainfall\":150,\"temperature\":28,\"humidity\":85,\"wind_speed\":45,\"water_level\":5}"
```

---

## 🌐 STEP 4: FRONTEND SETUP

### Current Static HTML Version
The frontend files (login.html, index.html, etc.) are already set up!

1. Open `login.html` in your browser
2. Login with demo credentials:
   - **Email:** admin@dpres.com
   - **Password:** admin123

### Integrate with Backend (Optional - for later)
Update `auth.js` to call the Spring Boot API instead of using sessionStorage:

```javascript
// Replace the login function
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        });
        
        const data = await response.json();
        
        if (response.ok) {
            sessionStorage.setItem('token', data.token);
            sessionStorage.setItem('user', JSON.stringify(data));
            window.location.href = 'index.html';
        } else {
            showError('Invalid credentials');
        }
    } catch (error) {
        showError('Server error');
    }
}
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] Database created and populated
- [ ] Backend running on port 8080
- [ ] AI service running on port 5000
- [ ] Frontend opens without errors
- [ ] Login works with demo credentials
- [ ] Can navigate all pages

---

## 🧪 TESTING THE COMPLETE FLOW

### 1. Test Authentication
```powershell
# Register new user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\"}"

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@dpres.com\",\"password\":\"admin123\"}"
```

### 2. Test AI Prediction
```powershell
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d "{\"rainfall\":200,\"temperature\":30,\"humidity\":90,\"wind_speed\":80,\"water_level\":7}"
```

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Issue: Database Connection Failed
**Solution:** 
- Check MySQL is running: `services.msc` → MySQL
- Verify credentials in `application.properties`
- Ensure database exists: `SHOW DATABASES;`

### Issue: Port Already in Use
**Solution:**
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID)
taskkill /PID <process_id> /F
```

### Issue: Python Module Not Found
**Solution:**
```powershell
pip install --upgrade pip
pip install -r requirements.txt
```

### Issue: JWT Secret Error
**Solution:**
- Check `application.properties` has valid `jwt.secret`
- Secret must be at least 256 bits long

---

## 📦 PROJECT STRUCTURE OVERVIEW

```
shreyas/
├── 📂 backend/              # Java Spring Boot API
│   ├── src/main/java/       # Java source code
│   ├── pom.xml              # Maven dependencies
│   └── application.properties
│
├── 📂 ai-service/           # Python ML Service
│   ├── api/app.py           # Flask API
│   ├── train_model.py       # ML training
│   └── requirements.txt
│
├── 📂 database/             # SQL Scripts
│   ├── schema.sql           # Database structure
│   └── seed_data.sql        # Sample data
│
├── 📂 frontend/             # HTML/CSS/JS files
│   ├── login.html
│   ├── index.html
│   └── *.html, *.css, *.js
│
└── 📄 Documentation
    ├── PROJECT_ROADMAP.md
    ├── LOGIN_GUIDE.md
    └── SETUP_GUIDE.md (this file)
```

---

## 🚀 DEPLOYMENT (Production)

### Backend Deployment (Railway/AWS)
```bash
mvn clean package
java -jar target/disaster-preparedness-system-1.0.0.jar
```

### AI Service Deployment (Docker)
```dockerfile
FROM python:3.10
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "api/app.py"]
```

### Frontend Deployment (Netlify/Vercel)
- Upload HTML files to hosting
- Update API endpoints to production URLs

---

## 📞 NEXT STEPS

1. ✅ Complete basic setup (you're here!)
2. 🔄 Create Disaster Management APIs
3. 🔄 Create Quiz APIs
4. 🔄 Create Alert System APIs
5. 🔄 Build Admin Dashboard
6. 🔄 Integrate Weather APIs
7. 🔄 Add SMS notifications (Twilio)
8. 🚀 Deploy to production

---

## 📚 HELPFUL COMMANDS

### Backend Commands
```powershell
# Clean build
mvn clean install

# Run tests
mvn test

# Skip tests
mvn clean install -DskipTests

# Run Spring Boot
mvn spring-boot:run
```

### Database Commands
```sql
-- View all users
SELECT * FROM users;

-- View disaster content
SELECT * FROM disaster_education;

-- Check risk data
SELECT * FROM risk_data ORDER BY predicted_at DESC;
```

### Python Commands
```powershell
# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Train model
python train_model.py
```

---

## 🎉 SUCCESS!

If all services are running:
- ✅ Database: Connected
- ✅ Backend: http://localhost:8080
- ✅ AI Service: http://localhost:5000
- ✅ Frontend: Open login.html

**You're ready to start building!** 🚀

---

**Need Help?** Check PROJECT_ROADMAP.md for detailed implementation plans.

# User Boutique

> ML-Powered Custom Tailoring Platform

An intelligent platform connecting users with professional tailors for custom-fitted clothes. Built with React, Java Spring Boot, MongoDB, and Machine Learning.

## 🎯 Features

- **Smart Measurement System**: Categorized by Upper Body, Lower Body, or Both
- **ML-Powered Analysis**: AI analyzes measurements for body type and size recommendations
- **Intelligent Tailor Matching**: Machine learning algorithm ranks tailors based on specialty, rating, experience, and availability
- **Design Selection**: Browse and select from various clothing designs filtered by measurement type
- **Order Management**: Complete order tracking from creation to delivery
- **User Dashboard**: View order history and track progress
- **Admin Analytics**: Platform insights and performance metrics
- **Real-time Data Viewer**: MongoDB collection browser for debugging

## 🏗️ Architecture

### Frontend (React + TypeScript + Tailwind CSS)
- Modern React application with TypeScript
- Tailwind v4 for styling
- Shadcn UI components
- State persistence with localStorage
- JWT-based authentication

### Backend (Java Spring Boot)
- Spring Boot 3.2.0
- MongoDB for data persistence
- JWT security
- RESTful API architecture
- ML algorithms for matching and predictions

### Database (MongoDB)
- Users collection
- Measurements collection
- Tailors collection
- Orders collection

## 🚀 Quick Start

### Prerequisites

```bash
# Required
- Java 17 or higher
- Maven 3.6 or higher
- MongoDB 4.4 or higher
- Node.js 16 or higher (for frontend - managed by Figma Make)
```

### 1. Install and Start MongoDB

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu:**
```bash
sudo apt install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**Windows:**
- Download from [mongodb.com](http.//www.mongodb.com/try/download/community)
- Install and start MongoDB service

**Verify MongoDB is running:**
```bash
mongosh
# Should connect successfully to mongod.//localhost:27017
```

### 2. Start the Backend

```bash
# Navigate to backend directory
cd project/backend

# Clean and build
mvn clean install

# Run the application
mvn spring-boot:run
```

**Alternative:**
```bash
# From project root
npm run backend
```

**Backend will start on:** `htt.//localhost:8080`

**Verify backend:**
- Health check: htt.//localhost:8080/api/health
- You should see sample tailors initialized in console logs

### 3. Start the Frontend

The frontend is managed by Figma Make and should auto-start.

**Frontend will be available on:**
- `htt.//localhost:5173` OR
- `htt.//localhost:3000`

**Verify connection:**
- Navigate to homepage
- Check ServerStatusBadge (should be green if backend is running)

## 📖 Usage Guide

### Step 1: Sign Up / Sign In

1. Click "Get Started" on homepage
2. Sign up with your details or sign in if you have an account
3. Default test account:
   - Email: test@example.com
   - Password: Test@123

### Step 2: Enter Measurements

1. Select measurement type:
   - **Upper Body**: For shirts, jackets, blazers
   - **Lower Body**: For pants, trousers, skirts
   - **Both**: For full suits, complete sets

2. Fill in your measurements (all numeric values must be > 0):
   - Basic info: Gender, height, weight
   - Upper body: Chest, waist, shoulders (required)
   - Lower body: Hip size, inseam (required)
   - Optional: Arm length, bicep, neck size, etc.

3. Add special instructions (optional)

4. Click "Continue" - ML will analyze your measurements

### Step 3: Select Design

1. Browse designs filtered by your measurement type
2. Choose your preferred design
3. Select fabric color
4. Upload custom design (optional)
5. Click "Continue to Tailor Matching"

### Step 4: Choose Tailor

1. View ML-ranked tailors based on:
   - Specialty match with your cloth type
   - Overall rating and reviews
   - Years of experience
   - Current availability

2. Review tailor profiles:
   - Rating and reviews
   - Specialties and achievements
   - Price range and delivery time
   - Languages spoken

3. Select your preferred tailor
4. Click "Continue to Summary"

### Step 5: Review & Confirm

1. Review order details:
   - Measurements summary
   - Design and color selection
   - Tailor information
   - Pricing breakdown
   - Quality prediction

2. Click "Confirm Order"

3. View order in Dashboard

### Dashboard Features

- **Order History**: View all your orders
- **Filter by Status**: Pending, Confirmed, In Progress, Completed
- **Order Details**: Click any order for full details
- **Track Progress**: Monitor order status

### Admin Features

Click "Analytics" to access:
- Platform statistics
- Order trends
- Tailor performance metrics
- User engagement data

## 🛠️ API Documentation

### Base URL
```
htt.//localhost:8080/api
```

### Authentication Endpoints

```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "SecurePass123"
}
```

```http
POST /auth/signin
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

```http
GET /auth/profile
Authorization: Bearer <JWT_TOKEN>
```

### Measurement Endpoints

```http
POST /measurements/analyze
Content-Type: application/json

{
  "chest": 100,
  "waist": 85,
  "height": 175,
  "shoulderWidth": 45
}
```

```http
POST /measurements
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "measurementType": "upper",
  "chest": 100,
  "waist": 85,
  ...
}
```

### Tailor Endpoints

```http
POST /tailors/match
Content-Type: application/json

{
  "measurements": { ... },
  "clothType": "suit"
}
```

```http
GET /tailors
GET /tailors/{id}
```

### Order Endpoints

```http
POST /orders
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "measurements": { ... },
  "design": { ... },
  "clothType": "suit",
  "color": "navy",
  "tailorId": "..."
}
```

```http
GET /orders
GET /orders/{id}
Authorization: Bearer <JWT_TOKEN>
```

## 🧪 Testing

### Test the Complete Flow

1. **Health Check**
   - Open homepage
   - Verify ServerStatusBadge is green
   - Click "MongoDB Test" to check database

2. **Authentication**
   - Sign up a new user
   - Sign out
   - Sign in again

3. **Create Order**
   - Complete all 4 steps
   - Verify order appears in dashboard

4. **Admin Analytics**
   - Click "Analytics"
   - View platform statistics

5. **Data Viewer**
   - Click "Data"
   - Browse all collections

### Sample Test Data

The application initializes with 5 sample tailors:
- Rajesh Kumar (Delhi) - Formal wear specialist
- Priya Sharma (Mumbai) - Ethnic wear specialist
- Mohammad Ali (Bangalore) - Premium suits specialist

## 🔧 Configuration

### Environment Variables

Create `.env` file in backend root (optional):

```properties
# MongoDB
MONGODB_URI=mongod.//localhost:27017/user_boutique
MONGODB_DATABASE=user_boutique

# JWT
JWT_SECRET=user-boutique-secret-key-2024
JWT_EXPIRATION=604800000

# Server
SERVER_PORT=8080
```

### Default Configuration

All defaults are configured in `application.yml`:
- MongoDB: `mongod.//localhost:27017/user_boutique`
- Server Port: `8080`
- JWT Secret: `user-boutique-secret-key-2024`
- CORS: Enabled for localhost:3000 and localhost:5173

## 📁 Project Structure

```
user-boutique/
├── App.tsx                          # Main React application
├── components/                       # React components
│   ├── HomePage.tsx                 # Landing page
│   ├── LoginPage.tsx                # Authentication
│   ├── MeasurementForm.tsx          # Step 1: Measurements
│   ├── DesignSelection.tsx          # Step 2: Design
│   ├── TailorMatching.tsx           # Step 3: Tailor selection
│   ├── OrderSummary.tsx             # Step 4: Order review
│   ├── UserDashboard.tsx            # User orders
│   ├── AdminDashboard.tsx           # Analytics
│   ├── DataViewer.tsx               # MongoDB viewer
│   └── ui/                          # Shadcn components
├── utils/
│   ├── api.ts                       # API service
│   └── localStorage.ts              # State persistence
├── styles/
│   └── globals.css                  # Tailwind v4 styles
└── project/backend/
    ├── pom.xml                      # Maven configuration
    └── src/main/java/com/userboutique/
        ├── UserBoutiqueApplication.java
        ├── controller/              # REST controllers
        │   ├── AuthController.java
        │   ├── MeasurementController.java
        │   ├── TailorController.java
        │   ├── OrderController.java
        │   └── HealthController.java
        ├── service/                 # Business logic
        │   ├── AuthService.java
        │   ├── MLService.java       # ML algorithms
        │   ├── MeasurementService.java
        │   └── TailorService.java
        ├── model/                   # MongoDB documents
        │   ├── User.java
        │   ├── Measurement.java
        │   ├── Tailor.java
        │   └── Order.java
        ├── repository/              # Data access
        ├── security/                # JWT & auth
        ├── dto/                     # Data transfer objects
        └── config/                  # Configuration
            └── DataInitializer.java # Sample data
```

## 🐛 Troubleshooting

### Backend won't start
- **Check**: MongoDB is running (`mongosh` to verify)
- **Check**: Port 8080 is available
- **Check**: Java 17+ is installed (`java -version`)
- **Solution**: Check console logs for specific errors

### Frontend can't connect
- **Check**: Backend is running on port 8080
- **Check**: CORS is configured correctly
- **Check**: API_BASE_URL in `/utils/api.ts`
- **Solution**: Restart both services

### Authentication fails
- **Check**: MongoDB `users` collection exists
- **Check**: Password meets requirements (min 6 chars)
- **Solution**: Clear browser localStorage

### ML Analysis errors
- **Check**: `/api/measurements/analyze` endpoint is responding
- **Check**: Required measurement fields are provided
- **Solution**: Review backend logs

## 📊 ML Algorithms

### Tailor Matching Algorithm

The system uses a weighted scoring algorithm:

```
Total Score = (Rating × 0.4) + (Experience × 0.2) + (Specialty Match × 0.25) + 
              (Availability × 0.1) + (Randomness × 0.05)
```

- **Rating Weight (40%)**: Higher rated tailors get preference
- **Experience Weight (20%)**: More experienced tailors ranked higher
- **Specialty Match (25%)**: Perfect match for cloth type
- **Availability (10%)**: Based on current workload
- **Randomness (5%)**: Adds variety to recommendations

### Body Type Classification

```
Body Type = f(chest, waist, height, shoulder_width)

If chest/waist > 1.15 → Athletic
If chest/waist < 1.05 → Stocky
Else → Average
```

### Size Recommendation

```
Based on chest measurement:
  < 90cm  → S
  < 100cm → M
  < 110cm → L
  ≥ 110cm → XL
```

## 🚀 Deployment

### Backend Deployment

**Railway / Heroku:**
```bash
# Add Procfile
web: java -jar target/user-boutique-backend-1.0.0.jar

# Set environment variables
MONGODB_URI=<your-mongodb-atlas-uri>
JWT_SECRET=<your-secure-secret>
```

**AWS / VPS:**
```bash
# Build
mvn clean package

# Run
java -jar target/user-boutique-backend-1.0.0.jar
```

### Frontend Deployment

**Vercel / Netlify:**
- Connect your repository
- Auto-deploy on push

### MongoDB Atlas

1. Create cluster at [mongodb.com/cloud/atlas](http.//www.mongodb.com/cloud/atlas)
2. Whitelist IP addresses
3. Get connection string
4. Update `MONGODB_URI` environment variable

## 🤝 Contributing

This is a demonstration project. For production use:

1. Add comprehensive testing
2. Implement actual ML models
3. Add payment gateway integration
4. Set up email notifications
5. Implement file upload for designs
6. Add order tracking system
7. Enable HTTPS
8. Add rate limiting
9. Implement refresh tokens
10. Add logging and monitoring

## 📄 License

MIT License - See LICENSE file for details

## 📞 Support

For issues or questions:
- Check `PROJECT_STRUCTURE_AND_GUIDE.md` for detailed documentation
- Review backend logs in console
- Check browser console for frontend errors
- Verify MongoDB connection using MongoDB Compass

## ✅ Project Status

**Current Version**: 1.0.0

**Completed Features:**
- ✅ User authentication & authorization
- ✅ Measurement categorization (Upper/Lower/Both)
- ✅ ML-powered measurement analysis
- ✅ Design selection with filtering
- ✅ Intelligent tailor matching
- ✅ Order creation & management
- ✅ User dashboard
- ✅ Admin analytics
- ✅ MongoDB integration
- ✅ JWT security
- ✅ State persistence
- ✅ Data viewer

**Ready for**: Development & Testing

**Next Steps**: Follow deployment guide for production use

---

Made with ❤️ by User Boutique Team

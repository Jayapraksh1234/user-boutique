# User Boutique - Project Structure and Setup Guide

## 📋 Overview
User Boutique is a full-stack ML-powered custom tailoring platform that connects users with professional tailors. Built with React, Java Spring Boot, MongoDB, and ML algorithms.

---

## 🗂️ Main Files Location

### Frontend (React + TypeScript)

#### Core Application Files
- **`/App.tsx`** - Main application entry point with routing logic
- **`/styles/globals.css`** - Tailwind v4 global styles and design system
- **`/package.json`** - Project metadata and branding

#### Utility Services
- **`/utils/api.ts`** - API service for backend communication (singleton)
- **`/utils/localStorage.ts`** - LocalStorage service for state persistence
- **`/utils/supabase/info.tsx`** - Supabase configuration (protected)

#### Main Components (`/components`)
1. **`HomePage.tsx`** - Landing page with branding and navigation
2. **`LoginPage.tsx`** - User authentication (sign in/sign up)
3. **`MeasurementForm.tsx`** - Step 1: Measurement input with ML analysis
4. **`DesignSelection.tsx`** - Step 2: Design and fabric selection
5. **`TailorMatching.tsx`** - Step 3: ML-powered tailor matching
6. **`OrderSummary.tsx`** - Step 4: Review and payment
7. **`UserDashboard.tsx`** - User order history and management
8. **`AdminDashboard.tsx`** - Analytics and platform insights
9. **`DataViewer.tsx`** - MongoDB data viewer for debugging
10. **`MongoDBTestPage.tsx`** - Database connection testing
11. **`MLShowcase.tsx`** - ML capabilities showcase
12. **`ServerStatusBadge.tsx`** - Backend health indicator

#### UI Components (`/components/ui`)
- 40+ Shadcn UI components (buttons, cards, forms, etc.)
- **`/components/figma/ImageWithFallback.tsx`** - Protected image component

---

### Backend (Java Spring Boot)

#### Main Application
- **`/project/backend/src/main/java/com/userboutique/UserBoutiqueApplication.java`**
  - Spring Boot application entry point

#### Configuration
- **`/project/backend/src/main/resources/application.yml`**
  - Server configuration (port: 8080)
  - MongoDB connection settings
  - JWT security configuration
  - CORS settings for frontend
  - Logging levels

- **`/project/backend/pom.xml`**
  - Maven dependencies
  - Spring Boot 3.2.0
  - MongoDB, Security, JWT, Validation

#### Controllers (`/project/backend/src/main/java/com/userboutique/controller`)
1. **`AuthController.java`** - Authentication endpoints
   - POST `/api/auth/signup` - User registration
   - POST `/api/auth/signin` - User login
   - GET `/api/auth/profile` - Get current user

2. **`MeasurementController.java`** - Measurement management
   - POST `/api/measurements` - Save measurements
   - GET `/api/measurements` - Get user measurements
   - POST `/api/measurements/analyze` - ML analysis endpoint
   - DELETE `/api/measurements` - Delete measurements

3. **`TailorController.java`** - Tailor operations
   - POST `/api/tailors/match` - ML-powered tailor matching
   - GET `/api/tailors` - Get all tailors
   - GET `/api/tailors/{id}` - Get specific tailor

4. **`OrderController.java`** - Order management
   - POST `/api/orders` - Create new order
   - GET `/api/orders` - Get user orders
   - GET `/api/orders/{id}` - Get specific order

5. **`HealthController.java`** - System health check
   - GET `/api/health` - Backend status

#### Services (`/project/backend/src/main/java/com/userboutique/service`)
1. **`MLService.java`** - Machine Learning algorithms
   - Tailor ranking and matching
   - Body type classification
   - Design complexity calculation

2. **`MeasurementService.java`** - Measurement processing
   - Validation and storage
   - Analysis integration

3. **`TailorService.java`** - Tailor business logic
   - Matching algorithm
   - Filtering and ranking

4. **`AuthService.java`** - Authentication logic
   - User management
   - Token validation

#### Models (`/project/backend/src/main/java/com/userboutique/model`)
1. **`User.java`** - User document schema
2. **`Measurement.java`** - Measurement document schema
3. **`Tailor.java`** - Tailor document schema
4. **`Order.java`** - Order document schema with nested classes

#### Security (`/project/backend/src/main/java/com/userboutique/security`)
1. **`JwtTokenProvider.java`** - JWT token generation/validation
2. **`JwtAuthenticationFilter.java`** - JWT filter for requests
3. **`CustomUserDetailsService.java`** - User details for Spring Security

#### Configuration Classes (`/project/backend/src/main/java/com/userboutique/config`)
1. **`SecurityConfig.java`** - Spring Security configuration
2. **`DataInitializer.java`** - Sample data initialization

#### Repositories (`/project/backend/src/main/java/com/userboutique/repository`)
1. **`UserRepository.java`** - User data access
2. **`MeasurementRepository.java`** - Measurement data access
3. **`TailorRepository.java`** - Tailor data access
4. **`OrderRepository.java`** - Order data access

---

## 🔧 Environment Variables

### Required for Backend
```yaml
# MongoDB (Optional - defaults provided)
MONGODB_URI=mongod.//localhost:27017/user_boutique
MONGODB_DATABASE=user_boutique

# JWT Security (Optional - default provided)
JWT_SECRET=user-boutique-secret-key-2024
```

### Frontend Configuration
- **API_BASE_URL**: `htt.//localhost:8080/api` (hardcoded in `/utils/api.ts`)

---

## 🚀 Setup Instructions

### Prerequisites
1. **Java 17+** - For Spring Boot backend
2. **Maven 3.6+** - For dependency management
3. **MongoDB 4.4+** - Database (local or cloud)
4. **Node.js 16+** - For frontend (managed by Figma Make)

### Backend Setup

1. **Install MongoDB**
   ```bash
   # macOS
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community

   # Ubuntu
   sudo apt install mongodb
   sudo systemctl start mongodb

   # Windows - Download from mongodb.com
   ```

2. **Start MongoDB**
   ```bash
   # Verify MongoDB is running
   mongosh
   # Should connect to mongod.//localhost:27017
   ```

3. **Build and Run Backend**
   ```bash
   cd project/backend
   mvn clean install
   mvn spring-boot:run
   ```

   Alternative using package.json:
   ```bash
   npm run backend
   ```

4. **Verify Backend**
   - Backend should start on `htt.//localhost:8080`
   - Health check: `htt.//localhost:8080/api/health`
   - Sample tailors will be auto-initialized in MongoDB

### Frontend Setup

The frontend is managed by Figma Make and should auto-start.

1. **Verify Frontend**
   - Frontend runs on `htt.//localhost:5173` or `htt.//localhost:3000`
   - Check ServerStatusBadge on homepage for backend connectivity

2. **Backend Connection**
   - Ensure backend is running first
   - Frontend will show red indicator if backend is down
   - API calls are made to `htt.//localhost:8080/api`

---

## 🧪 Testing the Application

### 1. Health Check
- Navigate to homepage
- Check ServerStatusBadge (should be green if backend is running)
- Click "MongoDB Test" to verify database connectivity

### 2. User Authentication Flow
1. Click "Get Started" on homepage
2. Sign up with:
   - Email: test@example.com
   - Password: Test@123
   - Name: Test User
   - Phone: 1234567890
3. Or sign in if account exists

### 3. Complete Order Flow

**Step 1: Measurements**
1. Select measurement type (Upper/Lower/Both)
2. Fill basic info (gender, height, weight)
3. Enter measurements based on type selected:
   - Upper: chest, waist, shoulders (required)
   - Lower: hip size, inseam (required)
4. All numeric values must be > 0
5. Click "Continue" - ML will analyze measurements

**Step 2: Design Selection**
1. Browse designs filtered by measurement type
2. Select a design (e.g., "Classic Formal Shirt")
3. Choose fabric color
4. Upload custom design (optional)
5. Click "Continue to Tailor Matching"

**Step 3: Tailor Matching**
1. ML algorithm ranks tailors based on:
   - Specialty match (25% weight)
   - Rating (40% weight)
   - Experience (20% weight)
   - Availability (10% weight)
2. View tailor details, ratings, reviews
3. Select preferred tailor
4. Click "Continue to Summary"

**Step 4: Order Summary**
1. Review all details
2. See pricing breakdown
3. Quality prediction based on tailor
4. Click "Confirm Order"
5. Redirected to dashboard

### 4. Dashboard Features
- View all orders
- Filter by status
- Track order progress
- View order details

### 5. Admin Analytics
- Click "Analytics" button
- View platform statistics
- Order trends and charts
- Tailor performance metrics

### 6. Data Viewer
- Click "Data" button
- Browse MongoDB collections:
  - Users
  - Measurements
  - Tailors
  - Orders
- Real-time data inspection

---

## 🔍 API Endpoints Reference

### Authentication
```
POST   /api/auth/signup      - Register new user
POST   /api/auth/signin      - Login user
GET    /api/auth/profile     - Get current user (requires JWT)
```

### Measurements
```
POST   /api/measurements          - Save measurements (requires JWT)
GET    /api/measurements          - Get user measurements (requires JWT)
POST   /api/measurements/analyze  - ML analysis (public)
DELETE /api/measurements          - Delete measurements (requires JWT)
```

### Tailors
```
POST   /api/tailors/match    - Match tailors using ML (public)
GET    /api/tailors          - Get all tailors (public)
GET    /api/tailors/{id}     - Get specific tailor (public)
```

### Orders
```
POST   /api/orders         - Create order (requires JWT)
GET    /api/orders         - Get user orders (requires JWT)
GET    /api/orders/{id}    - Get specific order (requires JWT)
```

### System
```
GET    /api/health         - Health check
```

---

## 🎯 Key Features Implementation

### 1. Measurement Categorization
- **Location**: `/components/MeasurementForm.tsx`
- Three types: Upper Body, Lower Body, Both
- Dynamic form fields based on selection
- Validation: all numeric values must be > 0

### 2. Design Filtering
- **Location**: `/components/DesignSelection.tsx`
- Designs filtered by measurement type
- Upper body → Shirts, Blazers, Kurtas
- Lower body → Pants, Trousers, Jeans
- Both → Suits, Complete Sets

### 3. ML-Powered Matching
- **Backend**: `/project/backend/src/main/java/com/userboutique/service/MLService.java`
- **Frontend**: `/components/TailorMatching.tsx`
- Scoring algorithm considers:
  - Specialty match
  - Rating and experience
  - Current workload
  - Randomization for variety

### 4. State Persistence
- **Location**: `/utils/localStorage.ts`
- Saves current step, order data, auth token
- Allows users to resume incomplete orders
- Auto-restore on page refresh

### 5. Authentication & Security
- JWT-based authentication
- Password hashing with BCrypt
- Protected routes on frontend
- Token validation on backend
- CORS enabled for development

---

## 📊 Database Schema

### Collections
1. **users** - User accounts
2. **measurements** - User measurements
3. **tailors** - Tailor profiles
4. **orders** - Customer orders

### Sample Data
- 5 tailors auto-initialized on startup
- Includes ratings, specialties, pricing
- Located in `DataInitializer.java`

---

## 🐛 Common Issues & Solutions

### Backend won't start
- **Check**: MongoDB is running (`mongosh` to verify)
- **Check**: Port 8080 is not in use
- **Check**: Java 17+ is installed (`java -version`)
- **Solution**: Review console logs for specific errors

### Frontend can't connect to backend
- **Check**: Backend is running on port 8080
- **Check**: CORS is properly configured in `application.yml`
- **Check**: API_BASE_URL in `/utils/api.ts` is correct
- **Solution**: Restart both frontend and backend

### Authentication fails
- **Check**: MongoDB has `users` collection
- **Check**: JWT secret is properly configured
- **Check**: Password meets validation requirements
- **Solution**: Clear localStorage and try again

### ML Analysis not working
- **Check**: `/api/measurements/analyze` endpoint is responding
- **Check**: Measurement data has required fields (chest, waist, height)
- **Solution**: Check backend logs for errors

---

## 📝 Next Steps for Production

1. **Environment Configuration**
   - Move to environment variables for sensitive data
   - Configure production MongoDB URI
   - Update CORS for production domain

2. **Security Enhancements**
   - Implement refresh tokens
   - Add rate limiting
   - Enable HTTPS

3. **ML Improvements**
   - Train actual ML models with real data
   - Implement collaborative filtering
   - Add image recognition for designs

4. **Payment Integration**
   - Integrate Razorpay/Stripe
   - Implement order tracking
   - Add email notifications

5. **Testing**
   - Unit tests for backend services
   - Integration tests for API endpoints
   - E2E tests for user flows

6. **Deployment**
   - Backend: Deploy to AWS/Heroku/Railway
   - Frontend: Deploy to Vercel/Netlify
   - MongoDB: Use MongoDB Atlas

---

## 📞 Support

For issues or questions:
1. Check backend logs: `project/backend/logs`
2. Check browser console for frontend errors
3. Review API responses in Network tab
4. Verify MongoDB data using MongoDB Compass or `mongosh`

---

## ✅ Project Status

**Completed:**
- ✅ User authentication (signup/signin)
- ✅ Measurement form with validation
- ✅ ML-powered measurement analysis
- ✅ Design selection with filtering
- ✅ ML-powered tailor matching
- ✅ Order creation and management
- ✅ User dashboard
- ✅ Admin analytics
- ✅ MongoDB integration
- ✅ JWT security
- ✅ State persistence
- ✅ Health monitoring
- ✅ Data viewer

**Production Ready:**
The application is fully functional for development and testing. Follow "Next Steps for Production" for deployment.

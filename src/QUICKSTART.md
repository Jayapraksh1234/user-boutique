# Quick Start Guide - User Boutique

Get up and running in 5 minutes!

## ⚡ Prerequisites

Before you begin, ensure you have:
- ☑️ **Java 17+** installed (`java -version` to check)
- ☑️ **Maven 3.6+** installed (`mvn -version` to check)
- ☑️ **MongoDB** installed and running
- ☑️ **Node.js 16+** (managed by Figma Make)

## 🚀 Step-by-Step Setup

### Step 1: Start MongoDB (5 seconds)

**Already have MongoDB running?** Skip to Step 2.

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongodb
```

**Windows:**
- Start MongoDB service from Services panel

**Verify it's running:**
```bash
mongosh
# Should connect successfully
```

### Step 2: Start Backend (30 seconds)

```bash
# Navigate to backend directory
cd project/backend

# Run the application (Maven will auto-download dependencies)
mvn spring-boot:run
```

**Wait for this message:**
```
Started UserBoutiqueApplication in X.XXX seconds
Sample tailors initialized successfully
```

✅ **Backend is now running on `htt.//localhost:8080`**

### Step 3: Verify Frontend (5 seconds)

The frontend should already be running (managed by Figma Make) on:
- `htt.//localhost:5173` OR
- `htt.//localhost:3000`

1. Open the URL in your browser
2. Look for **green ServerStatusBadge** on homepage
3. If red, ensure backend is running

✅ **You're all set!**

---

## 🎯 Test the Application

### Option 1: Quick Test (2 minutes)

1. Click **"Get Started"** on homepage
2. Click **"Sign up"** and fill:
   ```
   Name: Test User
   Email: test@example.com
   Phone: 1234567890
   Password: Test@123
   ```
3. Click **"Sign Up"**
4. You should be logged in and see your name in header

### Option 2: Complete Order Flow (5 minutes)

**Step 1: Measurements**
1. Select "Upper Body"
2. Fill basic info:
   - Gender: Male
   - Height: 175 cm
   - Weight: 70 kg
3. Fill upper body measurements:
   - Chest: 100 cm
   - Waist: 85 cm
   - Shoulders: 45 cm
4. Click "Continue" → ML analyzes measurements

**Step 2: Design**
1. Select "Classic Formal Shirt"
2. Choose color: Navy
3. Click "Continue"

**Step 3: Tailor**
1. View ML-ranked tailors
2. Select any tailor (e.g., "Rajesh Kumar")
3. Click "Continue"

**Step 4: Summary**
1. Review all details
2. Click "Confirm Order"
3. See order in Dashboard!

---

## 🔍 Verify Everything Works

### Check Backend Health
```bash
curl htt.//localhost:8080/api/health
```

Should return:
```json
{
  "status": "UP",
  "message": "User Boutique API is running"
}
```

### Check Database
```bash
mongosh
use user_boutique
db.tailors.countDocuments()
# Should return: 5 (sample tailors)
```

### Check Frontend
1. Homepage loads without errors
2. ServerStatusBadge is **green**
3. Can navigate to different pages

---

## 🐛 Common Issues & Fixes

### Backend won't start
```bash
# Issue: Port 8080 already in use
# Fix: Kill the process or use different port

# Find process on port 8080
lsof -ti:8080

# Kill it
kill -9 $(lsof -ti:8080)
```

### MongoDB connection error
```bash
# Issue: MongoDB not running
# Fix: Start MongoDB

brew services start mongodb-community  # macOS
sudo systemctl start mongodb           # Linux
```

### Frontend can't connect to backend
1. **Check:** Backend logs for errors
2. **Check:** URL is `htt.//localhost:8080`
3. **Fix:** Restart both frontend and backend

---

## 📚 What's Next?

### Explore Features
- ✅ Try the **MongoDB Test** page
- ✅ View **Analytics** dashboard
- ✅ Check **Data Viewer** for collections
- ✅ Create multiple orders

### Read Documentation
- 📖 `README.md` - Complete documentation
- 📖 `PROJECT_STRUCTURE_AND_GUIDE.md` - Detailed file locations
- 📖 `guidelines/Guidelines.md` - Development guidelines

### Test API Endpoints
Use Postman or curl to test:
```bash
# Health check
curl htt.//localhost:8080/api/health

# Get all tailors
curl htt.//localhost:8080/api/tailors

# Analyze measurements (no auth required)
curl -X POST htt.//localhost:8080/api/measurements/analyze \
  -H "Content-Type: application/json" \
  -d '{"chest":100,"waist":85,"height":175}'
```

---

## 🎉 Success!

You now have a fully functional ML-powered tailoring platform running locally!

**Frontend:** htt.//localhost:5173 (or :3000)
**Backend:** htt.//localhost:8080
**Database:** mongod.//localhost:27017/user_boutique

**Need help?** Check the full documentation in `README.md` or `PROJECT_STRUCTURE_AND_GUIDE.md`

---

## 🛑 Stopping the Application

### Stop Backend
Press `Ctrl+C` in the terminal running Maven

### Stop MongoDB (if needed)
```bash
brew services stop mongodb-community  # macOS
sudo systemctl stop mongodb           # Linux
```

### Stop Frontend
Frontend is managed by Figma Make - will stop automatically

---

**Happy Tailoring! 🎨✂️**

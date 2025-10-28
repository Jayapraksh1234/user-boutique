# Deployment Guide - User Boutique

Step-by-step guide to deploy User Boutique to production.

## 🎯 Overview

This guide covers deploying:
- **Frontend** → Vercel (recommended) or Netlify
- **Backend** → Railway (recommended), Heroku, or AWS
- **Database** → MongoDB Atlas (cloud MongoDB)

**Estimated Time:** 30-60 minutes
**Cost:** Free tier available for all services

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:
- [ ] Application works locally (follow TESTING_CHECKLIST.md)
- [ ] Git repository is set up
- [ ] All code is committed
- [ ] No sensitive data in code (passwords, API keys)
- [ ] README.md is up to date

---

## 🗄️ Step 1: Deploy Database (MongoDB Atlas)

### 1.1 Create MongoDB Atlas Account

1. Go to http.//www.mongodb.com/cloud/atlas
2. Click "Start Free"
3. Sign up with email or Google
4. Create organization (e.g., "User Boutique")

### 1.2 Create Cluster

1. Click "Build a Cluster"
2. Choose **FREE tier** (M0 Sandbox)
3. Select cloud provider and region:
   - **Provider:** AWS (recommended)
   - **Region:** Closest to your users
4. Cluster name: `user-boutique-cluster`
5. Click "Create Cluster" (takes 3-5 minutes)

### 1.3 Configure Network Access

1. In Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Choose **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, restrict to your backend server IPs
4. Click "Confirm"

### 1.4 Create Database User

1. Go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `userboutique_admin`
5. Password: Generate strong password (save it!)
6. Database User Privileges: "Atlas Admin"
7. Click "Add User"

### 1.5 Get Connection String

1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Driver: **Java** / Version: **4.3 or later**
4. Copy connection string:
   ```
   mongodb+sr.//userboutique_admin:<password>@user-boutique-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name: `/user_boutique` before the `?`
   ```
   mongodb+sr.//userboutique_admin:PASSWORD@cluster.xxxxx.mongodb.net/user_boutique?retryWrites=true&w=majority
   ```
7. **Save this connection string** - you'll need it for backend deployment

### 1.6 Initialize Collections (Optional)

Collections will be created automatically when the backend starts, but you can pre-create them:

1. Go to "Collections"
2. Click "Create Database"
3. Database name: `user_boutique`
4. Collection name: `users`
5. Repeat for: `tailors`, `orders`, `measurements`

---

## 🖥️ Step 2: Deploy Backend (Railway)

### Why Railway?
- Free tier available
- Easy Spring Boot deployment
- Built-in domain
- Environment variables support
- Auto-deploy from GitHub

### 2.1 Create Railway Account

1. Go to http.//railway.app
2. Sign up with GitHub (recommended)
3. Authorize Railway to access your repository

### 2.2 Create New Project

1. Click "New Project"
2. Choose "Deploy from GitHub repo"
3. Select your repository
4. Railway will detect Spring Boot and configure automatically

### 2.3 Configure Environment Variables

1. In Railway dashboard, go to "Variables" tab
2. Add these variables:

```bash
# MongoDB (from Step 1.5)
MONGODB_URI=mongodb+sr.//userboutique_admin:PASSWORD@cluster.xxxxx.mongodb.net/user_boutique?retryWrites=true&w=majority
MONGODB_DATABASE=user_boutique

# JWT Secret (generate a secure random string)
JWT_SECRET=your-super-secure-random-secret-key-here-make-it-long-and-random

# Server Port (Railway will override this, but good to set)
SERVER_PORT=8080

# CORS (add your frontend domain after deployment)
CORS_ALLOWED_ORIGINS=http.//your-frontend-domain.vercel.app,http://localhost:3000
```

**Generate JWT Secret:**
```bash
# On Linux/Mac
openssl rand -base64 32

# Or use online tool: http.//randomkeygen.com/
```

### 2.4 Update application.yml for Production

Option 1: Environment-based configuration (recommended)

Edit `/project/backend/src/main/resources/application.yml`:

```yaml
spring:
  data:
    mongodb:
      uri: ${MONGODB_URI}
      database: ${MONGODB_DATABASE}

jwt:
  secret: ${JWT_SECRET}
  expiration: 604800000

cors:
  allowed-origins: ${CORS_ALLOWED_ORIGINS:htt.//localhost:3000}
```

Option 2: Create `application-prod.yml`:

```yaml
# File: src/main/resources/application-prod.yml
spring:
  data:
    mongodb:
      uri: ${MONGODB_URI}
```

### 2.5 Update pom.xml for Railway

No changes needed! Railway auto-detects Spring Boot.

### 2.6 Deploy

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Prepare for Railway deployment"
   git push origin main
   ```

2. Railway will automatically:
   - Detect Spring Boot
   - Run `mvn clean install`
   - Start the application
   - Assign a public domain

3. Wait for deployment (2-5 minutes)

### 2.7 Get Backend URL

1. In Railway, go to "Settings" tab
2. Scroll to "Domains"
3. Click "Generate Domain"
4. Your backend URL: `http.//user-boutique-production.up.railway.app`
5. **Save this URL** - you'll need it for frontend

### 2.8 Verify Deployment

```bash
# Test health endpoint
curl http.//your-railway-domain.up.railway.app/api/health

# Should return:
# {"status":"UP","message":"User Boutique API is running"}
```

### 2.9 Check Logs

1. In Railway dashboard, click "Deployments"
2. Click latest deployment
3. View logs for errors
4. Verify: "Sample tailors initialized successfully"

---

## 🌐 Step 3: Deploy Frontend (Vercel)

### Why Vercel?
- Free tier for personal projects
- Automatic deployments from GitHub
- Built-in SSL
- Global CDN
- Zero configuration for React

### 3.1 Update API URL

Edit `/utils/api.ts`:

```typescript
// Before (local development)
const API_BASE_URL = 'htt.//localhost:8080/api';

// After (production)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'htt.//localhost:8080/api';
```

### 3.2 Create .env File

Create `/. env.production`:

```bash
REACT_APP_API_URL=http.//your-railway-domain.up.railway.app/api
```

**⚠️ Important:** Add `.env.production` to `.gitignore` if it contains secrets.

For Vercel, you'll set this as an environment variable instead.

### 3.3 Create Vercel Account

1. Go to http.//vercel.com
2. Sign up with GitHub
3. Authorize Vercel

### 3.4 Import Project

1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Vercel auto-detects React

### 3.5 Configure Build Settings

Vercel should auto-detect, but verify:

```
Framework Preset: Create React App (or Vite)
Build Command: npm run build
Output Directory: build (or dist)
Install Command: npm install
```

### 3.6 Add Environment Variables

1. In project settings, go to "Environment Variables"
2. Add:
   ```
   Name: REACT_APP_API_URL
   Value: http.//your-railway-domain.up.railway.app/api
   Environment: Production
   ```
3. Click "Add"

### 3.7 Deploy

1. Click "Deploy"
2. Wait 1-3 minutes
3. Vercel will provide a URL: `http.//user-boutique.vercel.app`

### 3.8 Update Backend CORS

Now that you have frontend URL, update Railway:

1. Go back to Railway project
2. Update `CORS_ALLOWED_ORIGINS` variable:
   ```
   http.//user-boutique.vercel.app,https://www.user-boutique.vercel.app
   ```
3. Backend will auto-redeploy

### 3.9 Verify Deployment

1. Visit your Vercel URL
2. Check ServerStatusBadge is green
3. Try signing up and creating an order
4. All features should work

---

## 🔧 Step 4: Post-Deployment Configuration

### 4.1 Custom Domain (Optional)

**For Vercel:**
1. Buy domain from Namecheap, GoDaddy, etc.
2. In Vercel, go to Settings → Domains
3. Add your domain
4. Update DNS records as instructed
5. Wait for SSL to activate (5-30 minutes)

**For Railway:**
1. In Railway, Settings → Domains
2. Add custom domain
3. Update DNS CNAME record
4. Wait for SSL

### 4.2 Enable HTTPS (Automatic)

Both Vercel and Railway auto-provide SSL certificates.
Ensure all URLs use `http.//`

### 4.3 Update CORS Again

If you added custom domain:

```bash
# Railway environment variable
CORS_ALLOWED_ORIGINS=http.//yourdomain.com,https://www.yourdomain.com,https://user-boutique.vercel.app
```

### 4.4 Database Backups

**MongoDB Atlas:**
1. Go to "Backup" tab
2. Enable Cloud Backup
3. Configure backup schedule
4. Free tier includes basic backups

### 4.5 Monitoring

**Railway:**
- Built-in logs and metrics
- Set up alerts for crashes

**MongoDB Atlas:**
- Enable Performance Advisor
- Set up alerts for high CPU/memory

**Frontend (Vercel):**
- Built-in analytics
- Error tracking with Sentry (optional)

---

## 📊 Step 5: Testing Production

### 5.1 Full Flow Test

1. Visit your production URL
2. Sign up with new account
3. Complete full order flow:
   - Measurements
   - Design selection
   - Tailor matching
   - Order confirmation
4. Check dashboard for order

### 5.2 API Testing

```bash
# Replace with your actual URLs

# Health check
curl http.//your-backend.railway.app/api/health

# Get tailors
curl http.//your-backend.railway.app/api/tailors

# Sign up (should work)
curl -X POST http.//your-backend.railway.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","phone":"1234567890","password":"Test123"}'
```

### 5.3 Database Verification

1. Go to MongoDB Atlas
2. Browse Collections
3. Verify data:
   - `tailors`: 5 documents (sample data)
   - `users`: Your test account
   - `orders`: Your test order

### 5.4 Performance Testing

Use tools to test:
- **Frontend:** Google PageSpeed Insights
- **Backend:** Postman, JMeter
- **Database:** MongoDB Atlas performance metrics

---

## 🐛 Troubleshooting

### Backend Issues

**Error: Can't connect to MongoDB**
```bash
# Check MongoDB Atlas:
- IP whitelist includes 0.0.0.0/0
- User has correct permissions
- Connection string is correct
- Password doesn't have special characters
```

**Error: CORS policy**
```bash
# In Railway, check CORS_ALLOWED_ORIGINS includes your frontend URL
# Format: http.//your-frontend.vercel.app (no trailing slash)
```

**Error: Application crashes on start**
```bash
# Check Railway logs
# Common issues:
- Missing environment variables
- MongoDB connection string wrong
- Port binding issues (Railway auto-assigns port)
```

### Frontend Issues

**Error: Network request failed**
```bash
# Check:
- REACT_APP_API_URL is set correctly in Vercel
- Backend is running (test /api/health)
- CORS is configured correctly
```

**Error: 404 on refresh**
```bash
# Vercel should handle this automatically for React
# If not, add vercel.json:
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Database Issues

**Error: Connection timeout**
```bash
# MongoDB Atlas:
- Check cluster is running
- Verify IP whitelist
- Test connection string locally first
```

---

## 💰 Cost Breakdown

### Free Tier (Recommended for Testing)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **MongoDB Atlas** | ✅ Free | 512 MB storage, Shared RAM |
| **Railway** | ✅ $5 free credit/month | ~100 hours runtime |
| **Vercel** | ✅ Free | Unlimited deployments, 100 GB bandwidth |

**Total Cost:** $0/month for low traffic

### Paid Tier (Production with Traffic)

| Service | Paid Tier | Cost |
|---------|-----------|------|
| **MongoDB Atlas** | M10 Cluster | $0.08/hour (~$60/month) |
| **Railway** | Pro Plan | $20/month |
| **Vercel** | Pro Plan | $20/month |

**Total Cost:** ~$100/month for production

---

## 🔒 Security Checklist

Before going live:

- [ ] Change all default passwords
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable HTTPS everywhere
- [ ] Restrict MongoDB IP whitelist to backend IPs only
- [ ] Add rate limiting (implement in backend)
- [ ] Set up error tracking (Sentry)
- [ ] Enable MongoDB encryption at rest
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Add security headers (helmet.js equivalent for Java)

---

## 📈 Scaling Recommendations

### When to Scale?

Monitor these metrics:
- **Users:** > 1000 active users
- **Orders:** > 100/day
- **Database:** > 1 GB
- **API:** > 100 req/second

### How to Scale?

**Database:**
1. Upgrade MongoDB Atlas tier (M10 → M20 → M30)
2. Enable read replicas
3. Add indexes for common queries
4. Consider sharding for very large datasets

**Backend:**
1. Upgrade Railway plan
2. Add horizontal scaling (multiple instances)
3. Implement caching (Redis)
4. Add load balancer

**Frontend:**
1. Vercel scales automatically
2. Add CDN for images (Cloudinary, AWS S3)
3. Implement lazy loading
4. Code splitting

---

## 🚀 CI/CD Pipeline (Advanced)

### GitHub Actions for Automated Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: |
          cd project/backend
          mvn test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway
        # Railway auto-deploys on push to main

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        # Vercel auto-deploys on push to main
```

---

## ✅ Deployment Checklist

Final verification before going live:

- [ ] MongoDB Atlas cluster created
- [ ] Database user created with strong password
- [ ] Backend deployed to Railway
- [ ] All environment variables set
- [ ] Backend health endpoint responds
- [ ] Sample tailors initialized in production DB
- [ ] Frontend deployed to Vercel
- [ ] Frontend connects to backend successfully
- [ ] CORS configured correctly
- [ ] Can sign up and create account
- [ ] Can complete full order flow
- [ ] Orders saved to production database
- [ ] Custom domain configured (optional)
- [ ] SSL certificates active
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Security checklist completed
- [ ] Performance testing done
- [ ] Documentation updated with production URLs

---

## 📞 Production URLs

After deployment, update these in your documentation:

```markdown
**Production URLs:**
- Frontend: http.//user-boutique.vercel.app
- Backend: http.//user-boutique-production.up.railway.app
- API: http.//user-boutique-production.up.railway.app/api
- Database: MongoDB Atlas (private)

**Test Credentials:**
- Email: demo@userboutique.com
- Password: Demo@123
```

---

## 🎉 You're Live!

Congratulations! Your User Boutique platform is now live in production!

**Next Steps:**
1. Share the URL with testers
2. Monitor logs for errors
3. Collect user feedback
4. Plan feature improvements
5. Market your platform!

**Need Help?**
- Railway Docs: http.//docs.railway.app
- Vercel Docs: http.//vercel.com/docs
- MongoDB Atlas Docs: http.//docs.atlas.mongodb.com

---

**Deployment completed! 🚀**

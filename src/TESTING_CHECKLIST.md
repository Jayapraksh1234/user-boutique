# Testing Checklist - User Boutique

Complete testing guide to verify all features are working correctly.

## 🔍 Pre-Testing Setup

- [ ] MongoDB is running (`mongosh` connects successfully)
- [ ] Backend is running on port 8080
- [ ] Frontend is accessible (port 5173 or 3000)
- [ ] Browser console is open (F12) to check for errors
- [ ] Network tab is open to monitor API calls

---

## ✅ Core Functionality Tests

### 1. Backend Health & Connectivity

#### Test 1.1: Health Check Endpoint
```bash
curl htt.//localhost:8080/api/health
```
**Expected:**
```json
{
  "status": "UP",
  "message": "User Boutique API is running"
}
```
- [ ] Returns 200 OK
- [ ] Message is correct

#### Test 1.2: MongoDB Connection
```bash
mongosh
use user_boutique
show collections
```
**Expected collections:**
- [ ] users
- [ ] tailors
- [ ] orders
- [ ] measurements

#### Test 1.3: Sample Data Initialization
```bash
db.tailors.countDocuments()
```
**Expected:**
- [ ] Returns 5 (sample tailors)
- [ ] Check backend logs for "Sample tailors initialized successfully"

---

### 2. Frontend Connection

#### Test 2.1: Homepage Load
- [ ] Navigate to frontend URL
- [ ] Page loads without errors
- [ ] "User Boutique" branding is visible
- [ ] ServerStatusBadge shows green (connected)
- [ ] No console errors

#### Test 2.2: Navigation
- [ ] All buttons are clickable
- [ ] Layout is responsive
- [ ] Images load correctly

---

### 3. Authentication System

#### Test 3.1: Sign Up
**Steps:**
1. Click "Get Started" on homepage
2. Click "Sign up" tab
3. Fill form:
   ```
   Name: Test User
   Email: test@example.com
   Phone: 1234567890
   Password: Test@123
   ```
4. Click "Sign Up"

**Verify:**
- [ ] No validation errors
- [ ] Success message appears
- [ ] Redirected to homepage
- [ ] User name appears in header
- [ ] JWT token stored in localStorage
- [ ] Backend logs show "User registered successfully"

**MongoDB Verification:**
```bash
db.users.find({ email: "test@example.com" })
```
- [ ] User document exists
- [ ] Password is hashed (bcrypt)
- [ ] createdAt and updatedAt timestamps exist

#### Test 3.2: Sign Up Validation
**Test invalid inputs:**
- [ ] Empty fields → Shows error messages
- [ ] Invalid email format → "Email should be valid"
- [ ] Short password (< 6 chars) → "Password must be at least 6 characters"
- [ ] Duplicate email → "Email is already registered"

#### Test 3.3: Sign Out
- [ ] Click "Logout" button
- [ ] Redirected to homepage
- [ ] User name removed from header
- [ ] localStorage cleared
- [ ] Can't access protected routes

#### Test 3.4: Sign In
**Steps:**
1. Click "Get Started"
2. Click "Sign in" tab
3. Enter credentials:
   ```
   Email: test@example.com
   Password: Test@123
   ```
4. Click "Sign In"

**Verify:**
- [ ] Successful login
- [ ] User name in header
- [ ] Can access dashboard
- [ ] Token stored in localStorage

#### Test 3.5: Sign In Validation
- [ ] Wrong password → "Invalid email or password"
- [ ] Non-existent email → "Invalid email or password"
- [ ] Empty fields → Error messages

---

### 4. Measurement Form (Step 1)

#### Test 4.1: Measurement Type Selection
- [ ] Click "Get Started" (while logged in)
- [ ] See 3 measurement type cards
- [ ] Click "Upper Body" → Card highlights
- [ ] Click "Lower Body" → Card highlights
- [ ] Click "Both" → Card highlights
- [ ] Not selecting any → Shows error on submit

#### Test 4.2: Basic Information
- [ ] Gender dropdown works
- [ ] Height input accepts numbers
- [ ] Weight input accepts numbers
- [ ] Preferred Fit dropdown works
- [ ] All basic fields are required

#### Test 4.3: Upper Body Measurements (when selected)
**Required fields when "Upper" or "Both" selected:**
- [ ] Chest field visible
- [ ] Waist field visible
- [ ] Shoulders field visible
- [ ] All three required
- [ ] Optional fields: arm length, bicep, neck size

#### Test 4.4: Lower Body Measurements (when selected)
**Required fields when "Lower" or "Both" selected:**
- [ ] Hip size field visible
- [ ] Inseam field visible
- [ ] Both required
- [ ] Optional fields: thigh size, outseam, waist to hip

#### Test 4.5: Validation Rules
**Test these scenarios:**
- [ ] Empty required fields → Error messages
- [ ] Value = 0 → "Value must be greater than 0"
- [ ] Value < 0 → "Value must be greater than 0"
- [ ] Valid values → No errors

**Example valid input:**
```
Gender: Male
Height: 175
Weight: 70
Chest: 100
Waist: 85
Shoulders: 45
```

#### Test 4.6: ML Analysis
**Steps:**
1. Fill all required fields
2. Click "Continue to Design Selection"

**Verify:**
- [ ] Button shows "Analyzing Measurements..."
- [ ] Loading animation appears
- [ ] API call to `/api/measurements/analyze`
- [ ] ML recommendation card appears
- [ ] Shows: Recommended Size, Body Type, Confidence %
- [ ] After 1.5 seconds, navigates to design selection

**Check backend logs:**
- [ ] "Analyzing measurements with ML"

**Example expected analysis:**
```
Recommended Size: M or L (based on chest)
Body Type: athletic/stocky/average
Confidence: 85%
```

---

### 5. Design Selection (Step 2)

#### Test 5.1: Design Filtering by Measurement Type
**If measurement type was "Upper":**
- [ ] Only upper body designs shown
- [ ] Shirts, jackets, blazers, kurtas visible
- [ ] No pants/trousers shown

**If measurement type was "Lower":**
- [ ] Only lower body designs shown
- [ ] Pants, trousers, jeans visible
- [ ] No shirts/jackets shown

**If measurement type was "Both":**
- [ ] All designs shown
- [ ] Suits, complete sets visible

#### Test 5.2: Design Selection
- [ ] All designs have images
- [ ] All designs have names
- [ ] All designs have descriptions
- [ ] Clicking design highlights the card
- [ ] Can select different designs
- [ ] Only one design can be selected at a time

#### Test 5.3: Color Selection
- [ ] Color dropdown is visible
- [ ] Multiple colors available
- [ ] Can select a color
- [ ] Selection is required

#### Test 5.4: Design Upload (Optional)
- [ ] Upload area is visible
- [ ] Can click to upload
- [ ] Shows file name after upload
- [ ] This is optional

#### Test 5.5: Navigation
- [ ] "Back" button returns to measurements
- [ ] Previous data is preserved
- [ ] "Continue" requires design and color
- [ ] "Continue" navigates to tailor matching

---

### 6. Tailor Matching (Step 3)

#### Test 6.1: ML-Powered Tailor Loading
**On page load:**
- [ ] Loading indicator appears
- [ ] API call to `/api/tailors/match`
- [ ] Request includes measurements and clothType
- [ ] Tailors load within 2 seconds

**Check backend logs:**
- [ ] "Matching tailors using ML algorithms"
- [ ] "Found X matching tailors"

#### Test 6.2: Tailor Display
**Each tailor card should show:**
- [ ] Avatar/photo
- [ ] Name
- [ ] Location
- [ ] Rating (stars)
- [ ] Number of reviews
- [ ] Experience (years)
- [ ] Specialties (tags)
- [ ] Price range
- [ ] Delivery time
- [ ] Languages
- [ ] Description
- [ ] Achievements

#### Test 6.3: Tailor Ranking
**Verify ML ranking is working:**
- [ ] Tailors are sorted by match score
- [ ] Higher rated tailors appear first (generally)
- [ ] Specialty match affects ranking
- [ ] Refresh page → order may change slightly (randomness)

**For "suit" cloth type:**
- [ ] Tailors with "suit" specialty ranked higher

#### Test 6.4: Tailor Selection
- [ ] Can click any tailor card
- [ ] Selected card highlights
- [ ] Can change selection
- [ ] Only one tailor can be selected
- [ ] "Continue" button requires selection

#### Test 6.5: Tailor Details
- [ ] Expand/collapse details works
- [ ] All information is readable
- [ ] Images load correctly

---

### 7. Order Summary (Step 4)

#### Test 7.1: Summary Display
**Verify all sections are shown:**
- [ ] Measurements summary
- [ ] Design details (name, color)
- [ ] Tailor information
- [ ] Pricing breakdown
- [ ] Estimated delivery
- [ ] Quality prediction

#### Test 7.2: Pricing Calculation
**Check pricing includes:**
- [ ] Base tailor price
- [ ] Material cost
- [ ] Total/final price
- [ ] Price matches selected tailor

#### Test 7.3: Quality Prediction
**Should show:**
- [ ] Quality score (0-100)
- [ ] Expected quality level
- [ ] Based on tailor rating
- [ ] Risk factors (if any)

#### Test 7.4: Order Creation
**Steps:**
1. Review all details
2. Click "Confirm Order"

**Verify:**
- [ ] Loading indicator appears
- [ ] API call to POST `/api/orders`
- [ ] Success message appears
- [ ] Redirected to dashboard
- [ ] Order appears in dashboard

**Check backend logs:**
- [ ] "Creating order for user: test@example.com"
- [ ] "Order created successfully with ID: ..."

**MongoDB Verification:**
```bash
db.orders.find().pretty()
```
- [ ] Order document exists
- [ ] Contains all order data
- [ ] Status is "PENDING"
- [ ] userId matches current user
- [ ] tailorId is correct
- [ ] Timestamps exist

#### Test 7.5: Navigation
- [ ] "Back" button returns to tailor matching
- [ ] Data is preserved
- [ ] Can create multiple orders

---

### 8. User Dashboard

#### Test 8.1: Dashboard Access
- [ ] Click "Dashboard" in header
- [ ] Page loads without errors
- [ ] Shows welcome message with user name

#### Test 8.2: Orders Display
**Verify:**
- [ ] All user orders are shown
- [ ] Orders sorted by date (newest first)
- [ ] Each order card shows:
  - Order ID
  - Status badge
  - Tailor name
  - Cloth type
  - Created date
  - Price
  - Delivery estimate

#### Test 8.3: Order Filtering
- [ ] Filter by status works
- [ ] Can select: All, Pending, Confirmed, In Progress, Completed
- [ ] Count updates correctly

#### Test 8.4: Order Details
- [ ] Click any order card
- [ ] Shows full order details
- [ ] Can close details
- [ ] Can view different orders

#### Test 8.5: Empty State
**Create new user with no orders:**
- [ ] Shows "No orders yet" message
- [ ] "Create New Order" button visible
- [ ] Button redirects to measurements

---

### 9. Admin Analytics

#### Test 9.1: Analytics Access
- [ ] Click "Analytics" button in header
- [ ] Page loads without errors
- [ ] Shows platform statistics

#### Test 9.2: Statistics Display
**Should show:**
- [ ] Total orders count
- [ ] Total users count
- [ ] Total tailors count
- [ ] Average order value
- [ ] Orders by status (chart/breakdown)

#### Test 9.3: Charts and Graphs
- [ ] Charts render correctly
- [ ] Data is accurate
- [ ] Legends are visible
- [ ] Tooltips work on hover

#### Test 9.4: Tailor Performance
- [ ] List of tailors with metrics
- [ ] Shows: orders completed, average rating, revenue
- [ ] Sorted by performance

---

### 10. Data Viewer

#### Test 10.1: Data Viewer Access
- [ ] Click "Data" button in header
- [ ] Page loads without errors

#### Test 10.2: Collection Browser
**Verify can view:**
- [ ] Users collection
- [ ] Tailors collection
- [ ] Orders collection
- [ ] Measurements collection

#### Test 10.3: Collection Data
**For each collection:**
- [ ] Click to view documents
- [ ] Documents display in JSON format
- [ ] All fields are visible
- [ ] Can expand/collapse nested objects
- [ ] Document count is accurate

#### Test 10.4: Real-time Updates
**Test:**
1. Create a new order
2. Go to Data Viewer
3. Check orders collection
- [ ] New order appears immediately

---

### 11. MongoDB Test Page

#### Test 11.1: Connection Test
- [ ] Click "MongoDB Test" in header
- [ ] Page loads without errors
- [ ] Shows connection status

#### Test 11.2: Database Operations
**Test operations:**
- [ ] Connection test shows "Connected"
- [ ] Can query collections
- [ ] Shows collection stats
- [ ] Error handling works (if MongoDB down)

---

### 12. State Persistence

#### Test 12.1: Order Flow Persistence
**Steps:**
1. Start creating an order
2. Complete measurements step
3. Refresh the page

**Verify:**
- [ ] User still logged in
- [ ] Returns to design selection step
- [ ] Measurement data preserved
- [ ] Can continue from where left off

#### Test 12.2: LocalStorage Data
**Check localStorage in browser:**
- [ ] `userboutique_auth_token` exists
- [ ] `userboutique_user` exists
- [ ] `userboutique_current_step` exists
- [ ] `userboutique_order_data` exists

#### Test 12.3: Logout Clears State
- [ ] Logout
- [ ] localStorage cleared
- [ ] Order data removed
- [ ] Can't resume incomplete order

---

### 13. Error Handling

#### Test 13.1: Backend Down
**Steps:**
1. Stop backend (Ctrl+C)
2. Try to login

**Verify:**
- [ ] Error message shown
- [ ] "Unable to connect to server" message
- [ ] ServerStatusBadge turns red
- [ ] User-friendly error display

#### Test 13.2: MongoDB Down
**Steps:**
1. Stop MongoDB
2. Restart backend
3. Try to create order

**Verify:**
- [ ] Error logged in backend
- [ ] Graceful error handling
- [ ] User sees appropriate message

#### Test 13.3: Invalid Data
**Test various invalid inputs:**
- [ ] Invalid JWT token → 401 Unauthorized
- [ ] Malformed JSON → 400 Bad Request
- [ ] Missing required fields → Validation errors
- [ ] Wrong data types → Type errors

---

### 14. Security Tests

#### Test 14.1: Protected Routes
**Without authentication:**
- [ ] Can't access `/api/orders`
- [ ] Can't access `/api/measurements`
- [ ] Can't access `/api/auth/profile`
- [ ] Returns 401 Unauthorized

#### Test 14.2: JWT Validation
**Test with:**
- [ ] Invalid token → 401
- [ ] Expired token → 401
- [ ] No token → 401
- [ ] Valid token → 200 OK

#### Test 14.3: Password Security
**MongoDB check:**
```bash
db.users.findOne({ email: "test@example.com" })
```
- [ ] Password is hashed (bcrypt)
- [ ] Password is not plain text
- [ ] Hash starts with "$2a$" or "$2b$"

---

### 15. Performance Tests

#### Test 15.1: Load Time
- [ ] Homepage loads in < 2 seconds
- [ ] Dashboard loads in < 3 seconds
- [ ] API responses in < 500ms

#### Test 15.2: Concurrent Users
**Create 3 users simultaneously:**
- [ ] All can sign up
- [ ] All can create orders
- [ ] No conflicts in database

#### Test 15.3: Large Data Sets
**Create 20+ orders:**
- [ ] Dashboard loads all orders
- [ ] Filtering still works fast
- [ ] No performance degradation

---

### 16. Browser Compatibility

#### Test 16.1: Chrome
- [ ] All features work
- [ ] No console errors
- [ ] Responsive design works

#### Test 16.2: Firefox
- [ ] All features work
- [ ] No console errors
- [ ] UI renders correctly

#### Test 16.3: Safari (if available)
- [ ] All features work
- [ ] No console errors

---

### 17. Mobile Responsiveness

#### Test 17.1: Mobile View
**Resize browser to mobile width (< 768px):**
- [ ] Layout adapts to mobile
- [ ] All buttons are clickable
- [ ] Forms are usable
- [ ] No horizontal scroll
- [ ] Navigation works

---

## 📊 Test Results Summary

### Pass/Fail Tracker

| Category | Total Tests | Passed | Failed | Notes |
|----------|-------------|--------|--------|-------|
| Backend Health | 3 | | | |
| Frontend Connection | 2 | | | |
| Authentication | 9 | | | |
| Measurements | 6 | | | |
| Design Selection | 5 | | | |
| Tailor Matching | 5 | | | |
| Order Summary | 5 | | | |
| User Dashboard | 5 | | | |
| Admin Analytics | 4 | | | |
| Data Viewer | 4 | | | |
| MongoDB Test | 2 | | | |
| State Persistence | 3 | | | |
| Error Handling | 3 | | | |
| Security | 3 | | | |
| Performance | 3 | | | |
| Browser Compatibility | 3 | | | |
| Mobile | 1 | | | |
| **TOTAL** | **66** | | | |

---

## 🐛 Bug Report Template

If you find any issues:

```markdown
**Bug:** [Brief description]
**Steps to Reproduce:**
1. 
2. 
3. 

**Expected:** 
**Actual:** 
**Environment:** 
- Browser:
- OS:
- Backend version:

**Console Errors:** 
[Paste any errors]

**Screenshots:** 
[If applicable]
```

---

## ✅ Final Verification

Before considering testing complete:

- [ ] All 66 tests passed
- [ ] No console errors during testing
- [ ] No backend errors in logs
- [ ] MongoDB data is consistent
- [ ] Can complete full order flow without issues
- [ ] Application is ready for demo/deployment

---

**Testing completed on:** _______________
**Tested by:** _______________
**Overall result:** PASS / FAIL

# 🚀 Quick Start Guide - Find-a-Study-Buddy

## Current Status
✅ Backend server: Running on http://localhost:5000
⚠️ Frontend server: Starting up...
⚠️ MongoDB: Needs to be installed or configured

## Step 1: Setup MongoDB (Choose ONE option)

### Option A: MongoDB Atlas (Cloud - RECOMMENDED, No Installation)
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create an account
3. Create a FREE cluster (M0 Sandbox)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Open `server\.env` and replace the MONGODB_URI with your string
7. Replace `<password>` with your database password

**Your .env should look like:**
```
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/study-buddy?retryWrites=true&w=majority
```

### Option B: Local MongoDB (Requires Installation)
1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Install MongoDB (use default settings)
3. MongoDB should auto-start as a service
4. The current `.env` is already configured for local MongoDB

## Step 2: Restart Backend Server

**In PowerShell terminal:**
```powershell
cd "c:\Users\Meghana SH\Desktop\Study\server"
npm run dev
```

You should see:
- ✅ MongoDB Connected
- 🚀 Server running on port 5000

## Step 3: Access the Application

### Frontend (React App)
The frontend is currently starting up. Once ready, it will open automatically at:
**http://localhost:3000**

If it doesn't open automatically:
```powershell
cd "c:\Users\Meghana SH\Desktop\Study\client"
npm start
```

### Backend API
Backend is running at: **http://localhost:5000**
Test it: http://localhost:5000 (should show "Find-a-Study-Buddy API is running!")

## Step 4: Register Your First User

1. Open http://localhost:3000
2. Click "Register"
3. Fill in your details:
   - Name: Your Name
   - Email: your.email@college.edu
   - Major: Computer Science
   - Year: Junior
   - Bio: Tell us about yourself
   - Password: (at least 6 characters)
4. Click Register

## Step 5: Start Using the App!

After registration, you can:
- ✅ Add classes from the Classes page
- ✅ Search for other students
- ✅ Send connection requests
- ✅ Chat with your study buddies in real-time

## 🐛 Troubleshooting

### MongoDB Connection Failed
**Error:** `MongoDB Connection Error`
**Solution:** 
- Local: Make sure MongoDB is installed and running
- Atlas: Check your connection string in `.env` file

### Port Already in Use
**Error:** `Port 3000/5000 is already in use`
**Solution:**
- Kill the process using that port
- Or change the port in respective config

### Cannot Find Module
**Error:** `Cannot find module 'xyz'`
**Solution:**
```powershell
cd server
npm install

cd ../client
npm install
```

## 📝 Next Steps

1. Create some test classes
2. Register multiple users (use different emails)
3. Search for users and connect
4. Start chatting!

## 🆘 Need Help?

Check the main [README.md](README.md) for:
- Detailed API documentation
- Deployment instructions
- Feature explanations
- MongoDB Atlas setup guide

---

**Happy Studying! 📚**

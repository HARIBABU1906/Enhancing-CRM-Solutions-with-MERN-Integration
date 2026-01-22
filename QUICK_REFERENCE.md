# 🚀 QUICK COMMAND REFERENCE

## Prerequisites Check
```bash
node -v
npm -v
```

---

## 🔧 MongoDB Setup (Choose One)

### Option 1: Local MongoDB
```bash
mongod
```

### Option 2: MongoDB Atlas (Cloud)
- Update MONGO_URI in `.env`
- Connection string already in `.env`

---

## ⚙️ BACKEND COMMANDS

### Install Dependencies
```bash
cd "e:\Mern tasker\mern-task-manager\server"
npm install
```

### Start Development Server
```bash
npm run dev
```
**Runs on:** `http://localhost:5000`

### Start Production Server
```bash
npm start
```

---

## 🎨 FRONTEND COMMANDS

### Install Dependencies
```bash
cd "e:\Mern tasker\mern-task-manager\client"
npm install
```

### Start Development Server
```bash
npm run dev
```
**Runs on:** `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 🔄 RUNNING BOTH SERVERS

### Terminal 1: Backend
```bash
cd "e:\Mern tasker\mern-task-manager\server"
npm run dev
# Wait for: ✓ Server running on port 5000
```

### Terminal 2: Frontend (New Terminal)
```bash
cd "e:\Mern tasker\mern-task-manager\client"
npm run dev
# Wait for: ➜ Local: http://localhost:5173/
```

---

## 📱 ACCESS THE APP

Open browser and go to:
```
http://localhost:5173
```

---

## 🧪 TESTING WITH POSTMAN

### 1. Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login User
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Copy Token from Response
```
Use the "token" value for next requests
```

### 4. Get All Tasks
```
GET http://localhost:5000/api/tasks
Authorization: <paste_token_here>
```

### 5. Create Task
```
POST http://localhost:5000/api/tasks
Authorization: <token>
Content-Type: application/json

{
  "title": "My Task",
  "description": "Task description"
}
```

### 6. Update Task
```
PUT http://localhost:5000/api/tasks/<task_id>
Authorization: <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "completed": true
}
```

### 7. Delete Task
```
DELETE http://localhost:5000/api/tasks/<task_id>
Authorization: <token>
```

---

## 🔍 DEBUGGING

### View Backend Logs
- Terminal shows real-time logs
- Errors display with stack trace

### View Frontend Console
- F12 → Console tab
- Check for API errors

### Check Network Requests
- F12 → Network tab
- Monitor API calls

### Check LocalStorage
- F12 → Application → LocalStorage
- Verify token is stored

---

## 🌐 DEPLOYMENT

### Push to GitHub
```bash
cd "e:\Mern tasker\mern-task-manager"
git status
git add .
git commit -m "MERN Task Manager Complete"
git branch -M main
git remote add origin <your_repo_url>
git push -u origin main
```

### Deploy Backend (Render)
1. Connect GitHub repository
2. Create new Web Service
3. Set environment variables
4. Deploy

### Deploy Frontend (Vercel)
1. Connect GitHub repository
2. Set VITE_API_URL to production backend
3. Deploy

---

## ⚡ USEFUL SHORTCUTS

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
rm -r node_modules package-lock.json
npm install
```

### Kill Port Process (Windows)
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Kill Port Process (macOS/Linux)
```bash
lsof -ti:5000 | xargs kill -9
```

---

## 📋 ENVIRONMENT VARIABLES

### .env File Location
```
e:\Mern tasker\mern-task-manager\.env
```

### Current Configuration
```env
MONGO_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=taskmanagersecret123
PORT=5000
VITE_API_URL=http://localhost:5000
```

### For Production
```env
MONGO_URI=<production_mongodb_url>
JWT_SECRET=<strong_secret_key>
PORT=<assigned_port>
VITE_API_URL=<production_url>
```

---

## ✅ QUICK CHECKLIST

### Before Running
- [ ] MongoDB running or connection string configured
- [ ] All dependencies installed
- [ ] .env file configured
- [ ] Ports 5000 and 5173 available

### After Starting Servers
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] No console errors
- [ ] Can access http://localhost:5173

### Testing
- [ ] Can register user
- [ ] Can login
- [ ] Can add task
- [ ] Can edit task
- [ ] Can delete task
- [ ] Can logout

---

## 📚 DOCUMENTATION FILES

- `README.md` - Full project overview
- `SETUP_GUIDE.md` - Detailed setup instructions
- `IMPLEMENTATION_SUMMARY.md` - Feature overview
- `QUICK_REFERENCE.md` - This file

---

**Happy Coding! 🚀**

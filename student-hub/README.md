# 🎓 Student Hub — Full Stack Web App

> React + Node.js + Express + MongoDB + Groq AI  
> Built during the GNT Web Studio Workshop — Vellalar College, March 2025

---

## 📦 What's Inside This Project?

```
student-hub/
├── client/          ← React frontend (what users see)
│   └── src/
│       ├── App.js
│       ├── index.css
│       ├── components/
│       │   ├── Navbar.js
│       │   └── Navbar.css
│       └── pages/
│           ├── Students.js   ← Add / Edit / Delete students
│           ├── Notes.js      ← Study notes organizer
│           └── Chat.js       ← AI chatbot
│
└── server/          ← Node.js backend (business logic + database)
    ├── server.js
    ├── models/
    │   ├── Student.js        ← MongoDB schema
    │   └── Note.js
    └── routes/
        ├── students.js       ← REST API for students
        ├── notes.js          ← REST API for notes
        └── ai.js             ← Groq AI chatbot endpoint
```

---

## 🛠️ Step 0 — Install These First (One Time Only)

| Tool | Download Link | Check if installed |
|------|--------------|-------------------|
| Node.js (v18+) | https://nodejs.org | `node -v` in terminal |
| VS Code | https://code.visualstudio.com | — |
| Git | https://git-scm.com | `git -v` in terminal |

> Open terminal and run `node -v` — if you see a version number like `v18.x.x`, you're good!

---

## 🔑 Step 1 — Get Your Free API Keys

You need **2 free API keys** to run this project.

### 1️⃣ MongoDB Atlas (Database)

1. Go to → **https://mongodb.com/atlas**
2. Click **"Try Free"** → Sign up with Google
3. Choose **Free M0 cluster** → Select **AWS** → Region: **Mumbai**
4. Click **"Create"**
5. **Database Access** → Add New User → give username + password → note them down
6. **Network Access** → Add IP Address → click **"Allow Access from Anywhere"**
7. Click **"Connect"** → **"Drivers"** → copy the connection string

It looks like this:
```
mongodb+srv://yourname:yourpassword@cluster0.xxxxx.mongodb.net/
```

### 2️⃣ Groq AI (Free AI API)

1. Go to → **https://console.groq.com**
2. Sign up with Google
3. Click **"API Keys"** → **"Create API Key"**
4. Copy the key — it starts with `gsk_...`

---

## ⚙️ Step 2 — Setup the Backend (Server)

Open VS Code → Open Terminal (`Ctrl + ~`)

```bash
# Go into the server folder
cd server

# Install all packages
npm install

# Create your environment file
cp .env.example .env
```

Now open the `.env` file and fill in your keys:

```env
MONGODB_URI=mongodb+srv://yourname:yourpassword@cluster0.xxxxx.mongodb.net/studenthub
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
PORT=5000
```

> ⚠️ **Never share your `.env` file with anyone. Never upload it to GitHub.**

---

## 🚀 Step 3 — Run the Backend

In the terminal (inside the `server` folder):

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected ✓
```

> If you see an error, check your `.env` file — the MongoDB URI or API key might be wrong.

---

## ⚛️ Step 4 — Run the Frontend (React App)

Open a **new terminal** (don't close the first one!):

```bash
# Go into the client folder
cd client

# Install all packages
npm install

# Start React app
npm start
```

Your browser will automatically open:  
👉 **http://localhost:3000**

---

## ✅ Final Check — Both Should Be Running

| Terminal | Command | Should show |
|----------|---------|-------------|
| Terminal 1 (server) | `npm run dev` | `Server running on port 5000` |
| Terminal 2 (client) | `npm start` | Browser opens at `localhost:3000` |

---

## 🧪 How to Test the API (Using Browser or Postman)

Open your browser and go to:

```
http://localhost:5000/api/students     ← should return [] (empty array)
http://localhost:5000/api/notes        ← should return []
```

If you see `[]` — your backend is working! 🎉

---

## 📄 API Endpoints Reference

### Students API

| Method | URL | What it does |
|--------|-----|-------------|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Notes API

| Method | URL | What it does |
|--------|-----|-------------|
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Add a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

### AI API

| Method | URL | What it does |
|--------|-----|-------------|
| POST | `/api/ai/chat` | Send message to AI chatbot |

---

## 🧠 React Concepts Used — Quick Reference

| Concept | Where it's used | What it does |
|---------|----------------|-------------|
| `useState` | All pages | Stores data like form values, student list |
| `useEffect` | Students, Notes | Fetches data from API when page loads |
| `useCallback` | `fetchStudents`, `handleDelete` | Prevents function from being recreated on every render |
| `useMemo` | Filtered list, stats | Recalculates only when data changes |
| Controlled form | All input fields | Input value is always synced with React state |
| Conditional render | Loading spinner, empty state, AI suggestions | Show different UI based on conditions |
| React Router | App.js, Navbar | Navigate between pages without reload |
| Props | Navbar, reusable components | Pass data from parent to child component |

---

## ❓ Common Errors & Fixes

**Problem:** `npm install` gives errors  
**Fix:** Make sure you're in the right folder (`cd server` or `cd client`) before running

---

**Problem:** `MongoDB connected` not showing  
**Fix:** Check your `MONGODB_URI` in `.env` — make sure username/password are correct and Network Access allows 0.0.0.0/0

---

**Problem:** AI chat not working  
**Fix:** Check your `GROQ_API_KEY` in `.env` — make sure it starts with `gsk_`

---

**Problem:** React app shows blank page  
**Fix:** Make sure the backend server is running in another terminal first

---

**Problem:** `Cannot find module 'groq-sdk'`  
**Fix:** Run `npm install` again inside the `server` folder

---

## 📚 Learn More — Free Resources

| Topic | Best Resource |
|-------|--------------|
| HTML, CSS, JavaScript | https://developer.mozilla.org |
| React | https://react.dev |
| Node.js + Express | https://expressjs.com |
| MongoDB | https://mongodb.com/docs |
| Groq AI | https://console.groq.com/docs |
| Free full stack course | https://freecodecamp.org |
| Project-based learning | https://theodinproject.com |

---

## 🏁 Quick Start Summary

```bash
# Terminal 1 — Backend
cd server
npm install
cp .env.example .env    # fill in your keys
npm run dev

# Terminal 2 — Frontend
cd client
npm install
npm start
```

Open browser → **http://localhost:3000** → Done! 🚀

---

*Made with ❤️ at GNT Web Studio Workshop — Vellalar College, March 2026*
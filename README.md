# 🚀 Portfolio Website (Full-Stack)

A modern **full-stack portfolio website** built using **React + FastAPI + MongoDB**, featuring a clean UI, interactive sections, and real-world backend integration.

---

## 🌐 Live Overview

* **Frontend:** React + Tailwind + Shadcn UI
* **Backend:** FastAPI (Python)
* **Database:** MongoDB

---

## 📁 Project Structure

```
portfolio-website/
│
├── frontend/                 # React Frontend
├── backend/                  # FastAPI Backend
├── setup.sh                  # Linux/macOS setup
├── setup.bat                 # Windows setup
├── README.md                 # Main documentation
```

Detailed structure reference: 

---

## ⚙️ Prerequisites

Make sure you have installed:

* Node.js (v18+)
* Python (v3.9+)
* MongoDB (v5.0+)
* Git (optional)

Check versions:

```bash
node --version
npm --version
python --version
mongod --version
```

---

## 🚀 Quick Start (Run Locally)

Full guide: 

### 1️⃣ Start MongoDB

```bash
mongod --dbpath /path/to/db
```

---

### 2️⃣ Setup Backend

```bash
cd backend

python -m venv venv

# Activate:
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt

uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

---

### 3️⃣ Setup Frontend

```bash
cd frontend

npm install
npm start
```

---

## 🌐 Access App

* Frontend → http://localhost:3000
* Backend → http://localhost:8001/api
* API Docs → http://localhost:8001/docs

---

## 🔑 Environment Variables

### Frontend `.env`

```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=3000
ENABLE_HEALTH_CHECK=false
```

### Backend `.env`

```env
MONGO_URL=mongodb://localhost:27017/
DB_NAME=portfolio_db
CORS_ORIGINS=http://localhost:3000
```

---

## ✨ Features

* 🎨 Modern UI with Tailwind + Glassmorphism
* 👤 Dynamic Portfolio Sections
* 📊 Skills Visualization
* 💼 Experience Timeline
* 🚀 Project Showcase
* 📧 Contact Form
* 🔗 Full-stack API integration

---

## 🛠️ Tech Stack

### Frontend

* React 19
* Tailwind CSS
* Shadcn UI
* Lucide Icons

### Backend

* FastAPI
* Motor (MongoDB async)
* Pydantic

### Database

* MongoDB

---

## 🧩 Customization

Update your data in:

```
/frontend/src/data/mock.js
```

You can modify:

* Name, bio
* Skills
* Projects
* Experience

---

## 🚀 Build for Production

### Frontend

```bash
cd frontend
npm run build
npx serve -s build
```

### Backend

```bash
uvicorn server:app --host 0.0.0.0 --port 8001
```

---

## 🐛 Common Issues

### MongoDB Not Running

```bash
mongod --dbpath /path/to/db
```

### Port Already in Use

```bash
lsof -ti:3000 | xargs kill -9
```

### Python Modules Missing

```bash
pip install -r requirements.txt
```

---

## 📦 Setup Guide (Detailed)

See full setup instructions:


---

## 🌍 Deployment Options

* Vercel (Frontend) + Render/Railway (Backend)
* Netlify + Render
* AWS / DigitalOcean

---

## 📄 License

This is a personal portfolio project. You can freely customize and use it.

---

## 🤝 Contributing / Help

If you face issues:

* Check setup steps
* Verify environment variables
* Ensure MongoDB is running

---

### ⭐ If you like this project, give it a star on GitHub!

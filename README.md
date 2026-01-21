## 🧳 Lost & Found Management System — Summary

A full-stack web application that helps users report **lost or found items** and allows administrators to **verify and manage submissions**. The system uses **fuzzy text matching** to suggest possible matches between lost and found items 🔍.

### 🧩 Tech Stack
- **Frontend:** React (Create React App) ⚛️ — deployed on **GitHub Pages**
- **Backend:** FastAPI + Uvicorn 🚀 — deployed on **Render**
- **Data Storage:** JSON file 📄

### ✨ Key Features
- User login (demo email/password or OTP) 🔐  
- Report lost/found items 🧳  
- Automatic match suggestions 🤝  
- Admin dashboard to view, approve, or delete items 🛠️  

### 🚀 Deployment
- Frontend and backend deployed **separately** 🔄  
- Environment variables used for local vs production API URLs ⚙️  

### 🧪 Local & Production
- Local: `localhost:3000` (frontend) & `localhost:8000` (backend)
- Production: HTTPS with **Render** (backend) and **GitHub Pages** (frontend) 🌐
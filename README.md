# 🎓 EliteElectra Tech Club - College Website

A modern, production-ready college club web portal built with **Next.js (React)**, **Java (Spring Boot)**, **Anthropic Claude AI**, and styled with **Tailwind CSS**, designed for deployment on **Vercel**.

---

## 📁 Project Architecture

```
college-club-website/
├── frontend/                     # Next.js 14 + Tailwind CSS (Deploy to Vercel)
│   ├── app/
│   │   ├── api/claude/route.ts   # Claude AI chat route & Java backend proxy
│   │   ├── layout.tsx            # Global navigation, branding & footer
│   │   ├── page.tsx              # Hero, Events, Team, Form & AI Chat drawer
│   │   └── globals.css           # Tailwind design system
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── backend/                      # Java 21 / Spring Boot 3 REST API
│   ├── src/main/java/com/collegeclub/
│   │   ├── ClubWebsiteApplication.java
│   │   ├── controller/ClubController.java  # /api/events, /api/join, /api/chat
│   │   ├── service/ClaudeService.java     # Anthropic Claude API client
│   │   └── model/                         # Event, Member, ChatRequest models
│   ├── src/main/resources/application.properties
│   ├── Dockerfile                         # Ready for Render / Railway / Cloud Run
│   └── pom.xml
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Set as Workspace in Antigravity
Open this project folder in Antigravity:
`C:\Users\user\.gemini\antigravity\scratch\college-club-website`

---

### 2. Running the Frontend (Next.js)

1. Open your terminal in the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### 3. Running the Java Backend (Spring Boot)

1. Open a terminal in the `backend` directory:
   ```bash
   cd backend
   ```
2. *(Optional)* Set your Anthropic API key in environment or in `application.properties`:
   ```powershell
   $env:ANTHROPIC_API_KEY="sk-ant-your-key-here"
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start at `http://localhost:8080`.

---

## 🌐 Deploying to Vercel

1. Push this project to your **GitHub** repository.
2. Go to [Vercel Dashboard](https://vercel.com/) and click **Add New > Project**.
3. Import your GitHub repository.
4. Set **Root Directory** to `frontend`.
5. Under **Environment Variables**, add:
   * `ANTHROPIC_API_KEY`: Your key from [Anthropic Console](https://console.anthropic.com/) (Optional: enables direct Claude AI responses on Vercel).
   * `JAVA_BACKEND_URL`: URL of your deployed Java backend (if hosted).
6. Click **Deploy**!

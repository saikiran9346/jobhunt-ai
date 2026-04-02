<div align="center">

# 🚀 JobHunt AI

### *Find Your Dream Job with the Power of AI*

![JobHunt AI](https://img.shields.io/badge/JobHunt-AI-6C63FF?style=for-the-badge&logo=robot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![LangChain](https://img.shields.io/badge/LangChain-121212?style=for-the-badge&logo=chainlink&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-LLM-FF6B6B?style=for-the-badge)

**An AI-powered job search platform that aggregates 50+ real job listings from multiple sources using natural language search**

[🌐 Live Demo](https://jobhunt-ai-roan.vercel.app) • [🐛 Report Bug](https://github.com/saikiran9346/jobhunt-ai/issues) • [💡 Request Feature](https://github.com/saikiran9346/jobhunt-ai/issues)

</div>

---

## ✨ What Makes This Special?

> Tired of missing opportunities on LinkedIn? JobHunt AI searches **5 job platforms simultaneously** in seconds using plain English — no filters, no dropdowns, just describe what you want!
```
"Python backend internship, remote, no experience needed"
         ↓
    LangChain Agent parses your intent
         ↓
  Searches 5 APIs simultaneously
         ↓
  AI filters, ranks & deduplicates
         ↓
    50+ relevant jobs in seconds ⚡
```

---

## 🎯 Features

### 🔍 Smart Search
- **Natural Language Input** — Just describe what you want in plain English
- **50+ Job Results** — Aggregated from 5 different job sources simultaneously
- **Internship vs Full Time** — AI automatically detects what you're looking for
- **Company-Specific Search** — Mention any company name and get their jobs
- **Recent First** — Always sorted by newest postings

### 🤖 AI Powered
- **JD Summarizer** — AI summarizes every job description into key points
- **Resume Match Score** — Upload your resume and get % match for each job
- **Skills Gap Analysis** — See exactly which skills you're missing
- **Resume Analyzer** — Get overall resume score + improvement suggestions

### 💾 Smart Storage
- **Save Jobs** — Bookmark interesting jobs (stored locally)
- **Search History** — Quick access to recent searches
- **Dark Mode** — Easy on the eyes, preference saved automatically

### 🎨 Great UX
- **Direct Apply Links** — One click to the actual job application
- **Company Logos** — Visual company identification
- **Salary Insights** — See salary ranges at a glance
- **Fully Responsive** — Works on mobile, tablet and desktop

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js | UI Framework |
| CSS Variables | Theming + Dark Mode |
| React Context | Global State Management |
| Custom Hooks | Reusable Logic |
| Axios | HTTP Client |
| Lucide React | Icons |
| React Router | Navigation |

### Backend
| Technology | Purpose |
|---|---|
| FastAPI | REST API Server |
| LangChain | AI Agent + Chains |
| Groq LLM (Llama 3.3 70B) | AI Processing |
| Python | Backend Language |
| Pdfplumber | Resume PDF Parsing |
| Asyncio | Parallel API Calls |

### Job Data Sources (All Free!)
| API | Coverage |
|---|---|
| Adzuna API | Global job listings |
| JSearch (RapidAPI) | Google Jobs aggregator |
| The Muse API | Company culture + jobs |
| RemoteOK API | Remote jobs worldwide |
| Arbeitnow API | Tech jobs |

### Deployment
| Service | Purpose |
|---|---|
| Vercel | Frontend Hosting |
| Render | Backend Hosting |
| GitHub | Version Control |

---

## 📁 Project Structure
```
jobhunt-ai/
├── frontend/                   # React Application
│   ├── src/
│   │   ├── components/         # 14 reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── PromptInput.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobGrid.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── JDSummary.jsx
│   │   │   ├── ResumeUpload.jsx
│   │   │   ├── MatchScore.jsx
│   │   │   ├── SalaryInsight.jsx
│   │   │   ├── SkillsGap.jsx
│   │   │   ├── SearchHistory.jsx
│   │   │   ├── SaveButton.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── pages/              # 3 pages
│   │   │   ├── Home.jsx
│   │   │   ├── SavedJobs.jsx
│   │   │   └── ResumeAnalyzer.jsx
│   │   ├── styles/             # All CSS files
│   │   ├── services/           # API calls
│   │   ├── context/            # Global state
│   │   └── hooks/              # Custom hooks
│   └── package.json
│
├── backend/                    # FastAPI Application
│   ├── app/
│   │   ├── main.py             # FastAPI entry point
│   │   ├── config.py           # Configuration
│   │   ├── agents/
│   │   │   └── job_agent.py    # LangChain Agent
│   │   ├── tools/              # Job API tools
│   │   │   ├── adzuna_tool.py
│   │   │   ├── jsearch_tool.py
│   │   │   ├── muse_tool.py
│   │   │   ├── remoteok_tool.py
│   │   │   └── arbeitnow_tool.py
│   │   ├── chains/             # LangChain chains
│   │   │   ├── summarize_chain.py
│   │   │   ├── match_chain.py
│   │   │   └── analyze_chain.py
│   │   ├── routers/            # API routes
│   │   │   ├── jobs.py
│   │   │   └── resume.py
│   │   └── utils/
│   │       ├── parser.py
│   │       └── deduplicator.py
│   └── requirements.txt
│
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v18+)
- [Python](https://python.org/) (v3.11+)
- [Git](https://git-scm.com/)

### API Keys Required (All Free!)

| API | Get Key At |
|---|---|
| Groq | [console.groq.com](https://console.groq.com) |
| Adzuna | [developer.adzuna.com](https://developer.adzuna.com) |
| JSearch | [rapidapi.com](https://rapidapi.com) |

---

### 📦 Installation

**1. Clone the repository**
```bash
git clone https://github.com/saikiran9346/jobhunt-ai.git
cd jobhunt-ai
```

**2. Setup Backend**
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**3. Configure Backend Environment**

Create `backend/.env` file:
```env
GROQ_API_KEY=your_groq_api_key
ADZUNA_APP_ID=your_adzuna_app_id
ADZUNA_APP_KEY=your_adzuna_app_key
JSEARCH_API_KEY=your_jsearch_api_key
```

**4. Setup Frontend**
```bash
cd ../frontend
npm install
```

**5. Configure Frontend Environment**

Create `frontend/.env` file:
```env
REACT_APP_API_URL=http://localhost:8000
```

---

### ▶️ Running the App

**Terminal 1 — Start Backend**
```bash
cd backend
venv\Scripts\activate
python -m uvicorn app.main:app --reload
```

Backend runs at: `http://localhost:8000`
API Docs at: `http://localhost:8000/docs`

**Terminal 2 — Start Frontend**
```bash
cd frontend
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🌐 Deployment

### Deploy Backend (Render)
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repository
4. Configure:
```
   Root Directory : backend
   Build Command  : pip install -r requirements.txt
   Start Command  : uvicorn app.main:app --host 0.0.0.0 --port $PORT
```
5. Add environment variables (same as `.env` file)

### Deploy Frontend (Vercel)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your repository
3. Configure:
```
   Root Directory : frontend
   Build Command  : react-scripts build
   Output Dir     : build
```
4. Add environment variable:
```
   REACT_APP_API_URL = https://your-backend.onrender.com
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/search` | Search jobs with natural language |
| POST | `/summarize` | AI summarize a job description |
| POST | `/match` | Get resume match score for a job |
| POST | `/resume/upload` | Upload and parse PDF resume |
| POST | `/resume/analyze` | AI analyze resume |
| GET | `/health` | Health check |

---

## 💡 Example Searches
```
"Python backend internship, remote, no experience"
"React developer job Bangalore fresher"
"Google data science internship"
"Full stack developer 0-2 years hybrid"
"Machine learning engineer entry level remote"
"Microsoft software engineer internship India"
"DevOps engineer job, AWS experience, remote"
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Saikiran** — Built with ❤️ using LangChain + React

[![GitHub](https://img.shields.io/badge/GitHub-saikiran9346-181717?style=for-the-badge&logo=github)](https://github.com/saikiran9346)

---

<div align="center">

### ⭐ Star this repo if you found it helpful!

*Built from scratch in one day — Frontend + Backend + AI + Deployment* 🚀

</div>

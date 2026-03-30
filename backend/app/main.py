from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import jobs, resume
from app.config import config

app = FastAPI(
    title="JobHunt AI",
    description="AI powered job search API",
    version="1.0.0",
)

# CORS — allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# routers
app.include_router(jobs.router,   tags=["Jobs"])
app.include_router(resume.router, tags=["Resume"])


@app.get("/")
def root():
    return {
        "message": "JobHunt AI backend is running!",
        "version": "1.0.0",
    }


@app.get("/health")
def health():
    return {"status": "ok"}

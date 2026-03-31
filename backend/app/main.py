from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.routers import jobs, resume
from app.utils.keepalive import keep_alive
import asyncio
import os

@asynccontextmanager
async def lifespan(app: FastAPI):
    # start keepalive on startup
    url = os.getenv("RENDER_EXTERNAL_URL", "")
    if url:
        asyncio.create_task(keep_alive(url))
    yield

app = FastAPI(
    title="JobHunt AI",
    description="AI powered job search API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

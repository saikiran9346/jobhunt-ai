from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.agents.job_agent       import run_job_agent
from app.chains.summarize_chain import summarize_job
from app.chains.match_chain     import get_match_score
import asyncio

router = APIRouter()

class SearchRequest(BaseModel):
    query:       str
    resume_text: str = None

class SummarizeRequest(BaseModel):
    job_description: str

class MatchRequest(BaseModel):
    job_description: str
    resume_text:     str


@router.post("/search")
async def search_jobs(request: SearchRequest):
    try:
        if not request.query.strip():
            raise HTTPException(status_code=400, detail="Query cannot be empty")

        # 60 second timeout for production
        jobs = await asyncio.wait_for(
            run_job_agent(
                query=request.query,
                resume_text=request.resume_text
            ),
            timeout=60.0
        )

        return {
            "success": True,
            "count":   len(jobs),
            "jobs":    jobs,
        }

    except asyncio.TimeoutError:
        raise HTTPException(status_code=504, detail="Search timed out. Please try again.")
    except Exception as e:
        print(f"Search error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/summarize")
async def summarize(request: SummarizeRequest):
    try:
        if not request.job_description.strip():
            raise HTTPException(status_code=400, detail="Job description cannot be empty")

        summary = summarize_job(request.job_description)
        return {"success": True, "summary": summary}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/match")
async def match_resume(request: MatchRequest):
    try:
        result = get_match_score(
            request.job_description,
            request.resume_text
        )
        return {"success": True, **result}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
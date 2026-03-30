from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from app.chains.analyze_chain import analyze_resume
import pdfplumber
import io

router = APIRouter()

class AnalyzeRequest(BaseModel):
    resume_text: str


@router.post("/resume/upload")
async def upload_resume(file: UploadFile = File(...)):
    try:
        if not file.filename.endswith('.pdf'):
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are supported"
            )

        contents    = await file.read()
        resume_text = ""

        with pdfplumber.open(io.BytesIO(contents)) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    resume_text += text + "\n"

        if not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from PDF"
            )

        return {
            "success":     True,
            "resume_text": resume_text[:5000],
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/resume/analyze")
async def analyze(request: AnalyzeRequest):
    try:
        if not request.resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="Resume text cannot be empty"
            )

        result = analyze_resume(request.resume_text)
        return {"success": True, **result}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
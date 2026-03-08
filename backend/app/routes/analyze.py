from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from app.services.parser import extract_text
from app.services.analyzer import analyze_resume
from app.models import AnalysisResult

router = APIRouter()


@router.post("/analyze", response_model=AnalysisResult)
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
):
    if not resume.content_type in {"application/pdf", "text/plain",
                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}:
        raise HTTPException(400, "Unsupported file type. Use PDF, DOCX, or TXT.")

    content = await resume.read()
    resume_text = extract_text(content, resume.content_type)

    if len(resume_text.strip()) < 100:
        raise HTTPException(400, "Could not extract text from resume. Ensure it's not image-based.")

    return await analyze_resume(resume_text, job_description)

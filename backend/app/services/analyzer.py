import json
import os
from openai import AsyncOpenAI
from app.models import AnalysisResult

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = """You are an expert resume coach and ATS specialist.
Analyze the resume against the job description and return a JSON object with this exact schema:
{
  "match_score": <integer 0-100>,
  "missing_skills": [<list of skills in JD not in resume>],
  "existing_skills": [<list of relevant skills present in resume>],
  "strengths": [<3-5 specific strengths of the resume>],
  "improvements": {
    "summary": "<specific improvement for summary section>",
    "experience": "<specific improvement for experience section>",
    "skills": "<specific improvement for skills section>"
  },
  "ats_keywords": [<important keywords from JD missing in resume>],
  "rewritten_bullets": [<2-3 improved bullet point rewrites, format: "Before: ... | After: ...">],
  "overall_feedback": "<2-3 sentence overall assessment>"
}
Return only valid JSON, no markdown."""


async def analyze_resume(resume_text: str, job_description: str) -> AnalysisResult:
    prompt = f"""RESUME:
{resume_text[:4000]}

JOB DESCRIPTION:
{job_description[:2000]}"""

    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt},
        ],
        temperature=0.2,
        response_format={"type": "json_object"},
    )

    data = json.loads(response.choices[0].message.content)
    return AnalysisResult(**data)

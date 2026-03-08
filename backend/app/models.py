from pydantic import BaseModel
from typing import List, Dict, Optional


class AnalysisResult(BaseModel):
    match_score: int
    missing_skills: List[str]
    existing_skills: List[str]
    strengths: List[str]
    improvements: Dict[str, str]
    ats_keywords: List[str]
    rewritten_bullets: List[str]
    overall_feedback: str

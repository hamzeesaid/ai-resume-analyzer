from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import analyze

app = FastAPI(
    title="AI Resume Analyzer",
    description="Analyze resumes against job descriptions using LLMs",
    version="1.0.0",
)

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
app.include_router(analyze.router, prefix="/api", tags=["analyze"])


@app.get("/health")
def health():
    return {"status": "ok"}

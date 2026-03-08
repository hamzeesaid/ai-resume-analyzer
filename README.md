# 📄 AI Resume Analyzer

Upload your resume and a job description — get instant AI-powered feedback, a match score, missing skills analysis, and rewrite suggestions. Built with FastAPI + Next.js + Claude/GPT-4.

## 🚀 Features

- **Match Score**: 0–100 compatibility score between resume and job description
- **Skills Gap Analysis**: Identify missing skills the job requires
- **Section Feedback**: Specific improvements for Summary, Experience, Skills
- **ATS Optimization**: Flag keywords missing from resume for ATS scanners
- **Rewrite Suggestions**: AI-generated bullet point rewrites
- **Export**: Download analysis as PDF report

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI |
| AI | OpenAI GPT-4o / Anthropic Claude |
| PDF Parsing | pypdf, python-docx |
| Frontend | Next.js 14, TailwindCSS |
| Charts | Recharts |
| Deployment | Vercel + Railway |

## 📁 Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/analyze.py
│   │   ├── services/
│   │   │   ├── parser.py      # Resume text extraction
│   │   │   ├── analyzer.py    # LLM analysis logic
│   │   │   └── scorer.py      # Match scoring
│   │   └── models.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx       # Upload page
    │   │   └── results/page.tsx
    │   └── components/
    │       ├── UploadForm.tsx
    │       ├── ScoreGauge.tsx
    │       ├── SkillsChart.tsx
    │       └── FeedbackCard.tsx
    ├── package.json
    └── .env.example
```

## ⚡ Quick Start

```bash
# Backend
cd backend
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload

# Frontend
cd frontend
npm install
npm run dev
```

## 📊 Example Output

```json
{
  "match_score": 78,
  "missing_skills": ["Kubernetes", "Terraform", "MLflow"],
  "strengths": ["Strong Python experience", "ML pipeline expertise"],
  "improvements": {
    "summary": "Add quantifiable impact metrics",
    "experience": "Use STAR format for bullet points"
  },
  "ats_keywords": ["containerization", "CI/CD", "model deployment"],
  "rewritten_bullets": [
    "Before: Worked on ML models",
    "After: Developed and deployed 3 production ML models reducing inference latency by 40%"
  ]
}
```

## 📄 License

MIT

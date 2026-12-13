# Job Harbor

AI-Assisted Recruitment and Candidate–Job Matching Platform.

## Architecture

- Frontend: React + TypeScript + Vite, Tailwind CSS, React Router, TanStack Query, Zod
- Backend: Node.js + Express + TypeScript, Drizzle ORM, PostgreSQL
- ML service: Python + FastAPI, scikit-learn, sentence-transformers

Full architecture documentation lives in the separate JobHarbor-Documentation repository/folder.

## Getting started

```bash
docker compose up -d postgres            # PostgreSQL
cd apps/api && cp .env.example .env && npm install && npm run db:migrate && npm run dev   # :3000
cd apps/web && cp .env.example .env && npm install && npm run dev                          # :5173
cd apps/ml && python -m venv .venv && pip install -r requirements.txt && uvicorn main:app --reload --port 8000
```

## Roles

- Candidate: register, profile, CV upload, search and apply for jobs, track applications, recommendations
- Recruiter: company, jobs, review applications, shortlist, interviews
- Admin: users, companies, jobs, moderation, analytics

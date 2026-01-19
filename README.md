# Enterprise AI Learning & Deployment Platform (Starter Kit)

An opinionated, production-ready starter repository implementing an **AI-driven, self-evolving learning ecosystem** so employees are **job-ready from Day 1**.

> ✅ Covers: Skill assessment, personalized dynamic learning paths, project-demand matching, continuous skill evolution, real task simulations, readiness certification, bench-time reduction, role-based dashboards, and AI agent orchestration.

---

## Quick Start (Local, Dev)

> Prereqs: Docker & Docker Compose, Node 18+, Python 3.10+.

```bash
# 1) Clone this repo
# 2) Create .env files (see .env.example below)
# 3) Start services
docker compose up --build

# 4) Seed sample data
python scripts/seed_data.py
```

- API: http://localhost:8000/docs
- Frontend (demo / clickable flow): http://localhost:5173

> For Windows, use `python` or `py` accordingly.

---

## Monorepo Structure

```
enterprise-ai-learning-platform/
  backend/                # FastAPI + SQLAlchemy + Agents
  frontend/               # React + Vite demo app (clickable flow)
  docs/                   # Architecture, decision logic, rollout
  infra/                  # Docker, compose, provisioning stubs
  scripts/                # Data seeding and utilities
  tests/                  # API & logic tests (pytest)
```

---

## Features → Requirements Mapping

- **Assess new hires on Day 1** → `backend/app/routers/assessment.py`, `agents/ai_assessment_agent.py`
- **Personalized learning & deployment paths (dynamic)** → `backend/app/services/recommender.py`, `routers/learning.py`
- **Evolve by project demand** → `routers/matching.py`, `agents/project_demand_agent.py`, `services/skill_graph.py`
- **Deployable faster via AI agents** → `/agents/*`, `/routers/certification.py`
- **Real project task simulation** → `/routers/simulation.py`, `/services/simulate.py`, `frontend` Simulation page
- **Certification for 'deployable readiness'** → `/routers/certification.py`
- **Bench-time reduction** → `/routers/matching.py` smart allocation endpoints
- **Role-based dashboards** → `frontend/src/pages/*`, `/routers/dashboards.py`

---

## Environment

Create `backend/.env` from example:

```env
# backend/.env
DATABASE_URL=postgresql+psycopg2://postgres:postgres@db:5432/learning
REDIS_URL=redis://redis:6379/0
VECTORDB_URL=http://qdrant:6333
JWT_SECRET=dev_secret_change_me
LLM_PROVIDER=openai
LLM_API_KEY=sk-xxxx
READINESS_THRESHOLD=0.78
```

---

## Security & RBAC
- JWT-based auth (Bearer). Roles: `employee`, `manager`, `hr`, `admin`.
- All write endpoints protected; demo seeds create one user per role.

---

## Notes
- This is a reference implementation with clean, testable boundaries.
- Swap out model providers or vector dbs with adapters in `services/`.

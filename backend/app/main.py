
# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers
from .routers import (
    auth,
    assessment,
    learning,
    matching,
    evolution,
    simulation,
    certification
)

app = FastAPI(title="Enterprise AI Learning Platform", version="0.1.0")

# CORS (dev-wide; tighten for prod)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(assessment.router, prefix="/assessment", tags=["assessment"])
app.include_router(learning.router, prefix="/learning", tags=["learning"])
app.include_router(matching.router, prefix="/matching", tags=["matching"])
app.include_router(evolution.router, prefix="/evolution", tags=["evolution"])
app.include_router(simulation.router, prefix="/simulation", tags=["simulation"])
app.include_router(certification.router, prefix="/cert", tags=["certification"])

@app.get("/")
def root():
    return {"status": "ok", "service": "enterprise-ai-learning"}

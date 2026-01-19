from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import ProjectDemand
from ..services.evolution_engine import EVOLUTION

router = APIRouter()

@router.get('/trends')

def trends(db: Session = Depends(get_db)):
    ds = db.query(ProjectDemand).all()
    snapshot = EVOLUTION.update([d.required_skills for d in ds])
    return snapshot

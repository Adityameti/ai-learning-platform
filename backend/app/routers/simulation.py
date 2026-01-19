from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..services.simulate import SAMPLE_TASKS, auto_score
from ..models import SimulationResult

router = APIRouter()

@router.get('/tasks')
def tasks():
    return SAMPLE_TASKS

@router.post('/submit')

def submit(payload: dict, db: Session = Depends(get_db)):
    scored = auto_score(payload.get('task_id'), payload.get('submission_text',''))
    db.add(SimulationResult(user_id=1, task_id=payload.get('task_id'), score=scored['score'], rubric=scored['rubric']))
    db.commit()
    return scored

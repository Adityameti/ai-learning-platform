
# backend/app/routers/learning.py
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict
from ..services.recommender import dynamic_learning_path

router = APIRouter()

class LearningPathRequest(BaseModel):
    assessment: Dict  # e.g., {"gaps": {...}}
    project_need: Dict[str, float]

@router.post('/path')
def create_path(payload: LearningPathRequest):
    gaps = payload.assessment.get('gaps', {})
    items = dynamic_learning_path(gaps, payload.project_need)
    # If items are Pydantic models, they have .dict(); otherwise return as-is
    return {'items': [i.dict() if hasattr(i, 'dict') else i for i in items]}

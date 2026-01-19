from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..schemas import AssessmentIn, AssessmentOut
from ..database import get_db
from ..models import Assessment
from ..services.agents.ai_assessment_agent import AIAssessmentAgent

router = APIRouter()

@router.post('/day1', response_model=AssessmentOut)
def assess(inp: AssessmentIn, db: Session = Depends(get_db)):
    agent = AIAssessmentAgent()
    skills = agent.assess(inp.resume_text or '', inp.quiz_answers or {})
    gaps = {k: max(0.0, 0.8-v) for k,v in skills.items()}
    db.add(Assessment(user_id=1, result={'skills': skills, 'gaps': gaps})); db.commit()
    return {'strengths': skills, 'gaps': gaps}

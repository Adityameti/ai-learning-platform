from pydantic import BaseModel
from typing import Dict, List, Optional, Any

class UserCreate(BaseModel):
    email: str
    name: str
    password: str
    role: str = 'employee'

class Token(BaseModel):
    access_token: str
    token_type: str = 'bearer'

class AssessmentIn(BaseModel):
    resume_text: Optional[str] = None
    quiz_answers: Optional[Dict[str, Any]] = None

class AssessmentOut(BaseModel):
    strengths: Dict[str, float]
    gaps: Dict[str, float]

class LearningItem(BaseModel):
    id: str
    title: str
    type: str
    effort_hours: float
    expected_gain: Dict[str, float]

class LearningPathOut(BaseModel):
    items: List[LearningItem]

class DemandIn(BaseModel):
    project_code: str
    required_skills: Dict[str, float]
    priority: int = 3

class MatchOut(BaseModel):
    user_id: int
    project_code: str
    fit_score: float
    rationale: str

class SimulationIn(BaseModel):
    task_id: str
    submission_text: str

class CertificationOut(BaseModel):
    granted: bool
    readiness_score: float
    pdf_path: Optional[str]

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import ProjectDemand, User

router = APIRouter()

@router.post('/demand')
def create_demand(payload: dict, db: Session = Depends(get_db)):
    d = ProjectDemand(project_code=payload.get('project_code'), required_skills=payload.get('required_skills',{}), priority=payload.get('priority',3))
    db.add(d); db.commit(); db.refresh(d)
    return {'id': d.id}

@router.get('/bench-matches')

def bench_matches(db: Session = Depends(get_db)):
    demands = db.query(ProjectDemand).filter(ProjectDemand.status=='open').all()
    users = db.query(User).filter(User.is_bench==True).all()
    out=[]
    for u in users:
        for d in demands:
            fit=0.0; rationale=[]
            for s,lvl in (d.required_skills or {}).items():
                has=0.5
                fit += min(has, lvl)
                rationale.append(('meets ' if has>=lvl else 'needs ')+s)
            out.append({'user_id': u.id, 'project_code': d.project_code, 'fit_score': round(fit/max(len(d.required_skills or {}),1),2), 'rationale': '; '.join(rationale)})
    out.sort(key=lambda x: x['fit_score'], reverse=True)
    return out[:20]

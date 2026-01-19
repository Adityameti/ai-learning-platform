from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from ..schemas import UserCreate, Token
from ..models import User
from ..database import get_db
from ..utils.security import make_token

router = APIRouter()

@router.post('/signup')
def signup(inp: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email==inp.email).first():
        raise HTTPException(400, 'exists')
    u = User(email=inp.email, name=inp.name, role=inp.role, hashed_password=inp.password)
    db.add(u); db.commit(); db.refresh(u)
    return {'id': u.id, 'email': u.email, 'name': u.name, 'role': u.role, 'readiness_score': u.readiness_score, 'is_bench': u.is_bench}

@router.post('/login', response_model=Token)
def login(inp: UserCreate, db: Session = Depends(get_db)):
    u = db.query(User).filter(User.email==inp.email).first()
    if not u or u.hashed_password != inp.password:
        raise HTTPException(401, 'bad credentials')
    return {'access_token': make_token({'sub': u.email, 'uid': u.id, 'role': u.role})}

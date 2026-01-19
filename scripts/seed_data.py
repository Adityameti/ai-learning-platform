from sqlalchemy.orm import Session
from backend.app.database import Base, engine, SessionLocal
from backend.app.models import User, Skill

Base.metadata.create_all(bind=engine)

db: Session = SessionLocal()
for email, name, role in [
  ('employee@corp.local','Employee One','employee'),
  ('manager@corp.local','Manager One','manager'),
  ('hr@corp.local','HR One','hr')
]:
    if not db.query(User).filter(User.email==email).first():
        db.add(User(email=email, name=name, role=role, hashed_password='password', is_bench=True))

db.commit()
for s in ['python','react','fastapi','sql','llm','typescript','docker']:
    if not db.query(Skill).filter(Skill.name==s).first():
        db.add(Skill(name=s, level=0.5))

db.commit(); print('Seeded')

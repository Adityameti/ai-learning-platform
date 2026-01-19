from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, JSON, ForeignKey, Table
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

user_skill = Table('user_skill', Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id')),
    Column('skill_id', Integer, ForeignKey('skills.id')),
)

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True)
    name = Column(String)
    role = Column(String, default='employee')
    hashed_password = Column(String)
    readiness_score = Column(Float, default=0.0)
    is_bench = Column(Boolean, default=True)
    skills = relationship("Skill", secondary=user_skill, back_populates="users")

class Skill(Base):
    __tablename__ = 'skills'
    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True)
    level = Column(Float, default=0.0)
    users = relationship("User", secondary=user_skill, back_populates="skills")

class ProjectDemand(Base):
    __tablename__ = 'project_demands'
    id = Column(Integer, primary_key=True)
    project_code = Column(String)
    required_skills = Column(JSON)
    priority = Column(Integer, default=3)
    status = Column(String, default='open')

class Assessment(Base):
    __tablename__ = 'assessments'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    result = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

class LearningPath(Base):
    __tablename__ = 'learning_paths'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    items = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

class SimulationResult(Base):
    __tablename__ = 'simulation_results'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    task_id = Column(String)
    score = Column(Float)
    rubric = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

class Certification(Base):
    __tablename__ = 'certifications'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    readiness_score = Column(Float)
    granted = Column(Boolean, default=False)
    pdf_path = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

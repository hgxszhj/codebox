from sqlalchemy import create_engine, Column, String, Integer, Float, JSON, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os

# Database URL
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./codegym.db")

# Create engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
Base = declarative_base()

# Database models
class LessonDB(Base):
    __tablename__ = "lessons"

    id = Column(String, primary_key=True, index=True)
    function_name = Column(String, index=True)
    category = Column(String, index=True)
    difficulty = Column(Integer)
    theory = Column(JSON)
    breakdown = Column(JSON)
    exercises = Column(JSON)
    examples = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

class UserProgressDB(Base):
    __tablename__ = "user_progress"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, index=True, default="anonymous")
    lesson_id = Column(String, index=True)
    completed_exercises = Column(JSON)
    score = Column(Float, default=0.0)
    last_attempt = Column(DateTime, default=datetime.utcnow)

# Database initialization
def init_db():
    """Initialize database and create tables"""
    Base.metadata.create_all(bind=engine)
    print("Database initialized successfully")

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

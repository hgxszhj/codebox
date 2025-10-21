from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List
from app.models.exercise import FunctionLesson, SubmitAnswerRequest, SubmitAnswerResponse
from app.database.database import get_db, LessonDB
from data.initial_lessons import INITIAL_LESSONS
import json

router = APIRouter()

@router.get("/", response_model=List[dict])
async def get_all_lessons(db: Session = Depends(get_db)):
    """Get all available lessons"""
    lessons = db.query(LessonDB).all()

    # If database is empty, seed it with initial lessons
    if not lessons:
        seed_lessons(db)
        lessons = db.query(LessonDB).all()

    return [
        {
            "id": lesson.id,
            "function_name": lesson.function_name,
            "category": lesson.category,
            "difficulty": lesson.difficulty,
        }
        for lesson in lessons
    ]

@router.get("/{lesson_id}", response_model=dict)
async def get_lesson(lesson_id: str, db: Session = Depends(get_db)):
    """Get a specific lesson by ID"""
    lesson = db.query(LessonDB).filter(LessonDB.id == lesson_id).first()

    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")

    return {
        "id": lesson.id,
        "function_name": lesson.function_name,
        "category": lesson.category,
        "difficulty": lesson.difficulty,
        "theory": lesson.theory,
        "breakdown": lesson.breakdown,
        "exercises": lesson.exercises,
        "examples": lesson.examples
    }

@router.get("/category/{category}")
async def get_lessons_by_category(category: str, db: Session = Depends(get_db)):
    """Get all lessons in a specific category"""
    lessons = db.query(LessonDB).filter(LessonDB.category == category).all()

    return [
        {
            "id": lesson.id,
            "function_name": lesson.function_name,
            "difficulty": lesson.difficulty,
        }
        for lesson in lessons
    ]

@router.post("/submit", response_model=SubmitAnswerResponse)
async def submit_answer(request: SubmitAnswerRequest):
    """Check if submitted answer is correct"""
    # This is a simple implementation
    # In production, you'd fetch the exercise from DB and validate properly

    correct = False
    explanation = ""

    # For now, we'll just return a basic response
    # TODO: Implement proper answer validation based on exercise type

    return SubmitAnswerResponse(
        correct=correct,
        explanation=explanation,
        next_exercise_id=None
    )

def seed_lessons(db: Session):
    """Seed database with initial lessons"""
    for lesson_data in INITIAL_LESSONS:
        lesson = LessonDB(
            id=lesson_data["id"],
            function_name=lesson_data["function_name"],
            category=lesson_data["category"],
            difficulty=lesson_data["difficulty"],
            theory=lesson_data["theory"],
            breakdown=lesson_data["breakdown"],
            exercises=lesson_data["exercises"],
            examples=lesson_data["examples"]
        )
        db.add(lesson)

    db.commit()
    print(f"Seeded {len(INITIAL_LESSONS)} lessons")

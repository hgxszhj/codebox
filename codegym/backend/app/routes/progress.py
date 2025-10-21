from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db, UserProgressDB
from datetime import datetime
from typing import List

router = APIRouter()

@router.get("/{user_id}")
async def get_user_progress(user_id: str = "anonymous", db: Session = Depends(get_db)):
    """Get progress for a specific user"""
    progress_records = db.query(UserProgressDB).filter(
        UserProgressDB.user_id == user_id
    ).all()

    return [
        {
            "lesson_id": record.lesson_id,
            "completed_exercises": record.completed_exercises,
            "score": record.score,
            "last_attempt": record.last_attempt.isoformat()
        }
        for record in progress_records
    ]

@router.post("/{user_id}/{lesson_id}")
async def update_progress(
    user_id: str,
    lesson_id: str,
    completed_exercise_id: str,
    score: float,
    db: Session = Depends(get_db)
):
    """Update user progress for a lesson"""

    # Check if progress record exists
    progress = db.query(UserProgressDB).filter(
        UserProgressDB.user_id == user_id,
        UserProgressDB.lesson_id == lesson_id
    ).first()

    if progress:
        # Update existing record
        if completed_exercise_id not in progress.completed_exercises:
            progress.completed_exercises.append(completed_exercise_id)
        progress.score = score
        progress.last_attempt = datetime.utcnow()
    else:
        # Create new record
        progress = UserProgressDB(
            user_id=user_id,
            lesson_id=lesson_id,
            completed_exercises=[completed_exercise_id],
            score=score,
            last_attempt=datetime.utcnow()
        )
        db.add(progress)

    db.commit()

    return {
        "message": "Progress updated successfully",
        "lesson_id": lesson_id,
        "completed_exercises": progress.completed_exercises,
        "score": progress.score
    }

@router.get("/{user_id}/stats")
async def get_user_stats(user_id: str = "anonymous", db: Session = Depends(get_db)):
    """Get overall statistics for a user"""
    progress_records = db.query(UserProgressDB).filter(
        UserProgressDB.user_id == user_id
    ).all()

    total_lessons = len(progress_records)
    total_exercises = sum(len(record.completed_exercises) for record in progress_records)
    average_score = sum(record.score for record in progress_records) / total_lessons if total_lessons > 0 else 0

    return {
        "total_lessons_started": total_lessons,
        "total_exercises_completed": total_exercises,
        "average_score": round(average_score, 2)
    }

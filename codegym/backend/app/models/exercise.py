from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class ExerciseType(str, Enum):
    FILL_BLANK = "fill_blank"
    MATCH_OUTPUT = "match_output"
    ORDER_STEPS = "order_steps"
    MULTIPLE_CHOICE = "multiple_choice"
    CODE_COMPLETION = "code_completion"

class DifficultyLevel(int, Enum):
    BEGINNER = 1
    INTERMEDIATE = 2
    ADVANCED = 3

class Theory(BaseModel):
    what: str = Field(..., description="What the function does")
    why: str = Field(..., description="Why it's useful")
    time_complexity: str = Field(..., description="Time complexity")
    space_complexity: Optional[str] = Field(None, description="Space complexity")
    notes: Optional[str] = Field(None, description="Additional notes")

class BreakdownStep(BaseModel):
    step: int
    code: str
    explanation: str

class Exercise(BaseModel):
    type: ExerciseType
    question: str
    template: Optional[str] = None
    options: Optional[List[Any]] = None
    answer: Any
    explanation: Optional[str] = None

class FunctionLesson(BaseModel):
    id: str
    function_name: str
    category: str
    difficulty: DifficultyLevel
    theory: Theory
    breakdown: List[BreakdownStep]
    exercises: List[Exercise]
    examples: List[str]

class SubmitAnswerRequest(BaseModel):
    exercise_id: str
    answer: Any

class SubmitAnswerResponse(BaseModel):
    correct: bool
    explanation: str
    next_exercise_id: Optional[str] = None

class UserProgress(BaseModel):
    user_id: str
    lesson_id: str
    completed_exercises: List[str]
    score: float
    last_attempt: str

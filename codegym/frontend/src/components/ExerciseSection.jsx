import { useState } from 'react';
import { Check, X, ChevronRight, Trophy } from 'lucide-react';
import FillBlankExercise from './exercises/FillBlankExercise';
import MatchOutputExercise from './exercises/MatchOutputExercise';
import MultipleChoiceExercise from './exercises/MultipleChoiceExercise';
import OrderStepsExercise from './exercises/OrderStepsExercise';
import CodeCompletionExercise from './exercises/CodeCompletionExercise';

function ExerciseSection({ lesson }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const exercises = lesson.exercises || [];
  const currentExercise = exercises[currentExerciseIndex];

  const handleSubmit = (answer) => {
    setCurrentAnswer(answer);

    // Check if answer is correct
    const correct = checkAnswer(currentExercise, answer);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct && !completedExercises.includes(currentExerciseIndex)) {
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
    }
  };

  const checkAnswer = (exercise, answer) => {
    const expectedAnswer = exercise.answer;

    // Handle different types of comparisons
    if (Array.isArray(expectedAnswer)) {
      return JSON.stringify(answer) === JSON.stringify(expectedAnswer);
    }

    return String(answer).trim().toLowerCase() === String(expectedAnswer).trim().toLowerCase();
  };

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentAnswer(null);
      setShowFeedback(false);
      setIsCorrect(false);
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setCurrentAnswer(null);
      setShowFeedback(false);
      setIsCorrect(false);
    }
  };

  const renderExercise = () => {
    if (!currentExercise) return null;

    const exerciseProps = {
      exercise: currentExercise,
      onSubmit: handleSubmit,
      showFeedback,
      isCorrect,
    };

    switch (currentExercise.type) {
      case 'fill_blank':
        return <FillBlankExercise {...exerciseProps} />;
      case 'match_output':
        return <MatchOutputExercise {...exerciseProps} />;
      case 'multiple_choice':
        return <MultipleChoiceExercise {...exerciseProps} />;
      case 'order_steps':
        return <OrderStepsExercise {...exerciseProps} />;
      case 'code_completion':
        return <CodeCompletionExercise {...exerciseProps} />;
      default:
        return <div>Unknown exercise type: {currentExercise.type}</div>;
    }
  };

  const progressPercentage = (completedExercises.length / exercises.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">Your Progress</h3>
          <span className="text-sm text-gray-600">
            {completedExercises.length} / {exercises.length} completed
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Exercise counter */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary-600">
            Exercise {currentExerciseIndex + 1}
          </span>
          <span className="text-gray-500">of {exercises.length}</span>
        </div>
        {completedExercises.includes(currentExerciseIndex) && (
          <div className="flex items-center space-x-2 text-green-600">
            <Check className="w-5 h-5" />
            <span className="font-medium">Completed</span>
          </div>
        )}
      </div>

      {/* Exercise content */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        {renderExercise()}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div
          className={`p-4 rounded-lg border-2 ${
            isCorrect
              ? 'bg-green-50 border-green-300'
              : 'bg-red-50 border-red-300'
          }`}
        >
          <div className="flex items-start space-x-3">
            {isCorrect ? (
              <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <X className="w-6 h-6 text-red-600 flex-shrink-0" />
            )}
            <div>
              <h4
                className={`font-semibold mb-1 ${
                  isCorrect ? 'text-green-900' : 'text-red-900'
                }`}
              >
                {isCorrect ? 'Correct!' : 'Not quite right'}
              </h4>
              <p className="text-gray-700">{currentExercise.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <button
          onClick={handlePrevious}
          disabled={currentExerciseIndex === 0}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentExerciseIndex === exercises.length - 1 ? (
          <div className="flex items-center space-x-2 text-green-600">
            <Trophy className="w-5 h-5" />
            <span className="font-medium">Last Exercise!</span>
          </div>
        ) : (
          <button
            onClick={handleNext}
            className="btn-primary flex items-center space-x-2"
          >
            <span>Next Exercise</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ExerciseSection;

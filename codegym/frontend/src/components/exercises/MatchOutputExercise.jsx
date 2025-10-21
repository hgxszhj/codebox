import { useState } from 'react';

function MatchOutputExercise({ exercise, onSubmit, showFeedback, isCorrect }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleSelect = (option) => {
    if (!showFeedback) {
      setSelectedAnswer(option);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      onSubmit(selectedAnswer);
    }
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-medium text-gray-900">{exercise.question}</h4>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {exercise.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isAnswerCorrect = showFeedback && option === exercise.answer;
          const isAnswerWrong = showFeedback && isSelected && !isCorrect;

          return (
            <button
              key={index}
              onClick={() => handleSelect(option)}
              disabled={showFeedback}
              className={`p-4 text-left border-2 rounded-lg font-medium transition-all ${
                isAnswerCorrect
                  ? 'border-green-500 bg-green-50 text-green-900'
                  : isAnswerWrong
                  ? 'border-red-500 bg-red-50 text-red-900'
                  : isSelected
                  ? 'border-primary-600 bg-primary-50 text-primary-900'
                  : 'border-gray-200 hover:border-primary-300 bg-white'
              } ${showFeedback ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <code className="text-lg">
                {typeof option === 'string' ? `"${option}"` : option}
              </code>
            </button>
          );
        })}
      </div>

      {/* Submit button */}
      {!showFeedback && (
        <button
          onClick={handleSubmit}
          disabled={selectedAnswer === null}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}
    </div>
  );
}

export default MatchOutputExercise;

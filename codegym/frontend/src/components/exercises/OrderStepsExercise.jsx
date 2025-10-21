import { useState } from 'react';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';

function OrderStepsExercise({ exercise, onSubmit, showFeedback }) {
  // Initialize with shuffled or original order
  const [orderedSteps, setOrderedSteps] = useState(
    exercise.options.map((option, index) => ({ text: option, originalIndex: index }))
  );

  const moveUp = (index) => {
    if (index > 0 && !showFeedback) {
      const newSteps = [...orderedSteps];
      [newSteps[index - 1], newSteps[index]] = [newSteps[index], newSteps[index - 1]];
      setOrderedSteps(newSteps);
    }
  };

  const moveDown = (index) => {
    if (index < orderedSteps.length - 1 && !showFeedback) {
      const newSteps = [...orderedSteps];
      [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
      setOrderedSteps(newSteps);
    }
  };

  const handleSubmit = () => {
    const currentOrder = orderedSteps.map((step) => step.originalIndex);
    onSubmit(currentOrder);
  };

  const getStepStatus = (index) => {
    if (!showFeedback) return null;

    const currentOrder = orderedSteps.map((step) => step.originalIndex);
    const correctOrder = exercise.answer;

    return currentOrder[index] === correctOrder[index];
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-medium text-gray-900">{exercise.question}</h4>
      <p className="text-sm text-gray-600">
        Arrange the steps in the correct order using the arrow buttons
      </p>

      {/* Steps */}
      <div className="space-y-2">
        {orderedSteps.map((step, index) => {
          const isCorrect = getStepStatus(index);

          return (
            <div
              key={index}
              className={`flex items-center space-x-3 p-3 rounded-lg border-2 ${
                showFeedback
                  ? isCorrect
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <GripVertical className="w-5 h-5 text-gray-400 flex-shrink-0" />

              <div className="flex-1 font-mono text-sm">{step.text}</div>

              {!showFeedback && (
                <div className="flex space-x-1">
                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === orderedSteps.length - 1}
                    className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit button */}
      {!showFeedback && (
        <button onClick={handleSubmit} className="btn-primary w-full">
          Submit Answer
        </button>
      )}
    </div>
  );
}

export default OrderStepsExercise;

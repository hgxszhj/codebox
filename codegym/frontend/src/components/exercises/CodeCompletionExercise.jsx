import { useState } from 'react';
import Editor from '@monaco-editor/react';

function CodeCompletionExercise({ exercise, onSubmit, showFeedback }) {
  const [code, setCode] = useState(exercise.template || '');

  const handleSubmit = () => {
    onSubmit(code);
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-medium text-gray-900">{exercise.question}</h4>
      <p className="text-sm text-gray-600">
        Complete the code by filling in the blanks (___):
      </p>

      {/* Code editor */}
      <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
        <Editor
          height="200px"
          defaultLanguage="python"
          value={code}
          onChange={(value) => setCode(value || '')}
          theme="vs-light"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            readOnly: showFeedback,
          }}
        />
      </div>

      {/* Show correct answer after submission */}
      {showFeedback && (
        <div>
          <h5 className="font-medium text-gray-900 mb-2">Correct Solution:</h5>
          <div className="border-2 border-green-300 rounded-lg overflow-hidden">
            <Editor
              height="200px"
              defaultLanguage="python"
              value={exercise.answer}
              theme="vs-light"
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>
        </div>
      )}

      {/* Submit button */}
      {!showFeedback && (
        <button onClick={handleSubmit} className="btn-primary w-full">
          Submit Answer
        </button>
      )}
    </div>
  );
}

export default CodeCompletionExercise;

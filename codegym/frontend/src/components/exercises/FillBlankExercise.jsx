import { useState } from 'react';
import Editor from '@monaco-editor/react';

function FillBlankExercise({ exercise, onSubmit, showFeedback }) {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(answer);
  };

  // Replace ___ in template with user input for preview
  const getPreviewCode = () => {
    return exercise.template.replace('___', answer || '___');
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-medium text-gray-900">{exercise.question}</h4>

      {/* Code template */}
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <Editor
          height="80px"
          defaultLanguage="python"
          value={getPreviewCode()}
          theme="vs-dark"
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'off',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            scrollbar: {
              vertical: 'hidden',
              horizontal: 'hidden',
            },
          }}
        />
      </div>

      {/* Input form */}
      {!showFeedback && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fill in the blank:
            </label>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Type your answer here..."
              autoFocus
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Submit Answer
          </button>
        </form>
      )}
    </div>
  );
}

export default FillBlankExercise;

import { ArrowRight } from 'lucide-react';
import Editor from '@monaco-editor/react';

function BreakdownSection({ lesson }) {
  const { breakdown } = lesson;

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Step-by-Step Breakdown
        </h3>
        <p className="text-gray-600">
          Understanding how {lesson.function_name} works under the hood
        </p>
      </div>

      <div className="space-y-4">
        {breakdown.map((step, index) => (
          <div
            key={step.step}
            className="flex items-start space-x-4 p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
          >
            {/* Step number */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                {step.step}
              </div>
            </div>

            {/* Step content */}
            <div className="flex-1">
              {/* Code */}
              <div className="mb-3 bg-gray-900 rounded-md overflow-hidden">
                <Editor
                  height="60px"
                  defaultLanguage="python"
                  value={step.code}
                  theme="vs-dark"
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    fontSize: 13,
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

              {/* Explanation */}
              <div className="flex items-start space-x-2">
                <ArrowRight className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{step.explanation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg border border-primary-100">
        <h4 className="font-semibold text-gray-900 mb-2">
          Understanding the Flow
        </h4>
        <p className="text-gray-700">
          These {breakdown.length} steps show exactly how {lesson.function_name} processes
          data internally. Understanding this flow will help you use it more effectively
          and debug issues when they arise.
        </p>
      </div>
    </div>
  );
}

export default BreakdownSection;

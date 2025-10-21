import { HelpCircle, Clock, Database, FileText } from 'lucide-react';
import Editor from '@monaco-editor/react';

function TheorySection({ lesson }) {
  const { theory, examples } = lesson;

  return (
    <div className="space-y-6">
      {/* What, Why, How */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
          <div className="flex items-center space-x-2 mb-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">What does it do?</h3>
          </div>
          <p className="text-gray-700">{theory.what}</p>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
          <div className="flex items-center space-x-2 mb-2">
            <FileText className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">Why use it?</h3>
          </div>
          <p className="text-gray-700">{theory.why}</p>
        </div>
      </div>

      {/* Complexity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-green-50 rounded-lg border border-green-100">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-900">Time Complexity</h3>
          </div>
          <p className="text-gray-700 font-mono text-sm">{theory.time_complexity}</p>
        </div>

        {theory.space_complexity && (
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
            <div className="flex items-center space-x-2 mb-2">
              <Database className="w-5 h-5 text-orange-600" />
              <h3 className="font-semibold text-orange-900">Space Complexity</h3>
            </div>
            <p className="text-gray-700 font-mono text-sm">{theory.space_complexity}</p>
          </div>
        )}
      </div>

      {/* Notes */}
      {theory.notes && (
        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
          <h3 className="font-semibold text-yellow-900 mb-2">Important Notes</h3>
          <p className="text-gray-700">{theory.notes}</p>
        </div>
      )}

      {/* Examples */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Examples</h3>
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <Editor
            height="300px"
            defaultLanguage="python"
            value={examples.join('\n\n')}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'off',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default TheorySection;

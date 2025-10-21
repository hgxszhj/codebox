import { useState } from 'react';
import { ArrowLeft, BookOpen, Code, Lightbulb, Target } from 'lucide-react';
import TheorySection from './TheorySection';
import BreakdownSection from './BreakdownSection';
import ExerciseSection from './ExerciseSection';

function LessonView({ lesson, onBack }) {
  const [currentTab, setCurrentTab] = useState('theory');

  const tabs = [
    { id: 'theory', label: 'Theory', icon: Lightbulb },
    { id: 'breakdown', label: 'Breakdown', icon: Code },
    { id: 'exercises', label: 'Exercises', icon: Target },
  ];

  return (
    <div>
      {/* Back button and header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Lessons</span>
        </button>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-3 mb-2">
            <BookOpen className="w-8 h-8 text-primary-600" />
            <h1 className="text-3xl font-bold text-gray-900">{lesson.function_name}</h1>
          </div>
          <p className="text-gray-600">{lesson.category}</p>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-6 border-b-2 font-medium text-sm transition-colors ${
                    currentTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab content */}
        <div className="p-6">
          {currentTab === 'theory' && <TheorySection lesson={lesson} />}
          {currentTab === 'breakdown' && <BreakdownSection lesson={lesson} />}
          {currentTab === 'exercises' && <ExerciseSection lesson={lesson} />}
        </div>
      </div>
    </div>
  );
}

export default LessonView;

import { BookOpen, ArrowRight } from 'lucide-react';

const difficultyColors = {
  1: 'bg-green-100 text-green-800',
  2: 'bg-yellow-100 text-yellow-800',
  3: 'bg-red-100 text-red-800',
};

const difficultyLabels = {
  1: 'Beginner',
  2: 'Intermediate',
  3: 'Advanced',
};

function LessonList({ lessons, onSelectLesson }) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Python Standard Library Training
        </h2>
        <p className="text-gray-600">
          Choose a function to break down and master through interactive exercises
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => onSelectLesson(lesson.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {lesson.function_name}
                  </h3>
                  <p className="text-sm text-gray-500">{lesson.category}</p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  difficultyColors[lesson.difficulty]
                }`}
              >
                {difficultyLabels[lesson.difficulty]}
              </span>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">Start Training</span>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {lessons.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No lessons available yet.</p>
        </div>
      )}
    </div>
  );
}

export default LessonList;

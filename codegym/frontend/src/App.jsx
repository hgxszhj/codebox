import { useState, useEffect } from 'react';
import { lessonsAPI } from './services/api';
import LessonList from './components/LessonList';
import LessonView from './components/LessonView';
import { Dumbbell, Trophy, Code2 } from 'lucide-react';

function App() {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const response = await lessonsAPI.getAll();
      setLessons(response.data);
    } catch (err) {
      setError('Failed to load lessons. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectLesson = async (lessonId) => {
    try {
      const response = await lessonsAPI.getById(lessonId);
      setSelectedLesson(response.data);
    } catch (err) {
      console.error('Failed to load lesson:', err);
    }
  };

  const handleBackToList = () => {
    setSelectedLesson(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Dumbbell className="w-8 h-8 text-primary-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">CodeGym</h1>
                <p className="text-sm text-gray-600">Master Python, One Rep at a Time</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Code2 className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Python Stdlib</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-medium text-gray-700">Level 1</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading exercises...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-800">{error}</p>
            <button
              onClick={loadLessons}
              className="mt-4 btn-primary"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && !selectedLesson && (
          <LessonList
            lessons={lessons}
            onSelectLesson={handleSelectLesson}
          />
        )}

        {!loading && !error && selectedLesson && (
          <LessonView
            lesson={selectedLesson}
            onBack={handleBackToList}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-8 text-center text-sm text-gray-500">
        <p>Built with React + FastAPI | Breaking down Python stdlib functions atomically</p>
      </footer>
    </div>
  );
}

export default App;

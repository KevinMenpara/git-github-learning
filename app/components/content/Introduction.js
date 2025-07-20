export default function Introduction() {
    return (
      <div className="space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Git & GitHub Path</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Mastering Git & GitHub: Your End-to-End Journey</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Welcome to your interactive guide to mastering version control. This application is designed to take you from the fundamental concepts of Git to advanced, real-world workflows used by professional developers. Whether you're a student, a junior developer, or an experienced programmer looking to solidify your skills, this structured path will provide the knowledge and practice you need.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">📚</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Learn</h3>
              <p className="text-sm text-gray-600">Master core concepts and advanced techniques</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">💻</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Practice</h3>
              <p className="text-sm text-gray-600">Hands-on exercises and real-world scenarios</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">🚀</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Apply</h3>
              <p className="text-sm text-gray-600">Use your skills in professional environments</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 rounded-lg" role="alert">
            <h3 className="font-bold text-blue-800 mb-3 text-lg">How to Use This Guide</h3>
            <p className="text-blue-700">
              Follow the sections in order for a structured learning experience. Don't just read—try the commands, engage with the interactive visualizations, and complete the exercises to build muscle memory. Navigate through the sections using the sidebar to begin your journey.
            </p>
          </div>
        </div>
      </div>
    );
  }
  
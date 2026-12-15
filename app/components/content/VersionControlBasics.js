import { History, FileText, Users, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export default function VersionControlBasics() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <History className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Version Control Basics</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Version control is the foundation of modern software development. It's a system that tracks changes to files over time, 
            allowing you to recall specific versions later. Understanding version control is essential before diving into Git.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">What is Version Control?</h3>
              <p className="text-blue-700">
                Version control is a system that records changes to a file or set of files over time so that you can recall 
                specific versions later. It's like having an unlimited "undo" button for your project.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Why Use Version Control?</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Track changes over time</li>
                <li>• Collaborate with others</li>
                <li>• Revert to previous versions</li>
                <li>• Branch and experiment safely</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Types of Version Control Systems</h2>
          
          <div className="space-y-6 mb-8">
            <div className="border-l-4 border-red-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Local Version Control</h3>
              <p className="text-gray-600 mb-3">
                The simplest form of version control, where you copy files into another directory (perhaps a time-stamped directory). 
                This approach is very common because it is so simple, but it is also incredibly error prone.
              </p>
              <div className="bg-red-50 p-4 rounded-sm">
                <p className="text-red-700 text-sm">
                  <strong>Example:</strong> Creating folders like "project_v1", "project_v2", "project_final", "project_final_really"
                </p>
              </div>
            </div>

            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Centralized Version Control</h3>
              <p className="text-gray-600 mb-3">
                Systems like CVS, Subversion, and Perforce have a single server that contains all the versioned files, 
                and a number of clients that check out files from that central place.
              </p>
              <div className="bg-yellow-50 p-4 rounded-sm">
                <p className="text-yellow-700 text-sm">
                  <strong>Example:</strong> SVN, CVS, Perforce - Single source of truth, but single point of failure
                </p>
              </div>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Distributed Version Control</h3>
              <p className="text-gray-600 mb-3">
                In distributed version control systems like Git, Mercurial, Bazaar, or Darcs, clients don't just check out 
                the latest snapshot of the files; rather, they fully mirror the repository.
              </p>
              <div className="bg-green-50 p-4 rounded-sm">
                <p className="text-green-700 text-sm">
                  <strong>Example:</strong> Git, Mercurial - Every clone is a full backup of the repository
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Concepts</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Repository</h3>
              <p className="text-gray-600">
                A repository is a directory that contains your project files and the entire history of changes. 
                It's the heart of version control.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Commit</h3>
              <p className="text-gray-600">
                A commit is a snapshot of your repository at a specific point in time. Each commit has a unique identifier 
                and contains information about what changed.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Branch</h3>
              <p className="text-gray-600">
                A branch is a separate line of development. It allows you to work on features or fixes without 
                affecting the main codebase.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Merge</h3>
              <p className="text-gray-600">
                Merging combines changes from different branches. It's how you integrate work from multiple 
                developers or features.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Version Control Workflow</h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Basic Workflow Steps</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</div>
                <span className="text-blue-700">Make changes to your files</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</div>
                <span className="text-blue-700">Stage the changes you want to commit</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</div>
                <span className="text-blue-700">Commit the changes with a descriptive message</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</div>
                <span className="text-blue-700">Push changes to share with others (if using remote repository)</span>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Benefits of Version Control</h2>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-semibold text-green-800">Backup & Recovery</h4>
              <p className="text-green-700 text-sm">Never lose your work again</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-semibold text-blue-800">Collaboration</h4>
              <p className="text-blue-700 text-sm">Work together seamlessly</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-semibold text-purple-800">History</h4>
              <p className="text-purple-700 text-sm">Track all changes over time</p>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Note</h3>
                <p className="text-yellow-700">
                  Version control is not just for code! You can use it for any type of file - documents, 
                  configuration files, design assets, and more. Many teams use version control for their 
                  entire project, not just the source code.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
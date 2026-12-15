import { Heart, Brain, Zap, Shield, Users, Clock, Database, GitBranch } from 'lucide-react';

export default function GitPhilosophy() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Heart className="w-8 h-8 text-red-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Philosophy & Design</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git was created by Linus Torvalds in 2005 for the development of the Linux kernel. Understanding Git's philosophy 
            and design principles helps you use it more effectively and understand why it works the way it does.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Core Design Principles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <Database className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Content-Addressable Storage</h3>
                    <p className="text-gray-600 text-sm">Every object is identified by its content hash, not by filename or location</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <GitBranch className="w-6 h-6 text-green-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Distributed Development</h3>
                    <p className="text-gray-600 text-sm">Every clone is a complete repository with full history</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Shield className="w-6 h-6 text-red-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Data Integrity</h3>
                    <p className="text-gray-600 text-sm">SHA-1 hashes ensure data cannot be corrupted without detection</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Zap className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Speed & Efficiency</h3>
                    <p className="text-gray-600 text-sm">Most operations are local, making Git extremely fast</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Non-Linear Development</h3>
                    <p className="text-gray-600 text-sm">Branches and merges support complex workflows</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Immutability</h3>
                    <p className="text-gray-600 text-sm">Once committed, history is preserved and cannot be altered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Git's Mental Model</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Snapshots, Not Differences</h3>
              <p className="text-green-700 mb-3">
                Unlike other VCS systems that store information as a list of file-based changes, Git thinks of its data more like 
                a series of snapshots of a miniature filesystem. With Git, every time you commit, it takes a picture of what all 
                your files look like at that moment and stores a reference to that snapshot.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <p className="text-green-800 text-sm">
                  <strong>Key Insight:</strong> Git stores the complete state of your project at each commit, not just the differences.
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Three States</h3>
              <p className="text-blue-700 mb-3">
                Git has three main states that your files can reside in: modified, staged, and committed.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-3 rounded-sm text-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full mx-auto mb-2"></div>
                  <h4 className="font-semibold text-gray-800 text-sm">Modified</h4>
                  <p className="text-gray-600 text-xs">File changed but not staged</p>
                </div>
                <div className="bg-white p-3 rounded-sm text-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                  <h4 className="font-semibold text-gray-800 text-sm">Staged</h4>
                  <p className="text-gray-600 text-xs">File marked for next commit</p>
                </div>
                <div className="bg-white p-3 rounded-sm text-center">
                  <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
                  <h4 className="font-semibold text-gray-800 text-sm">Committed</h4>
                  <p className="text-gray-600 text-xs">File safely stored in history</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Git's Object Model</h2>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Four Types of Objects</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold text-gray-800">Blob Objects</h4>
                  <p className="text-gray-600 text-sm">Store the actual content of files</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-semibold text-gray-800">Tree Objects</h4>
                  <p className="text-gray-600 text-sm">Represent directory structures and file names</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-semibold text-gray-800">Commit Objects</h4>
                  <p className="text-gray-600 text-sm">Contain metadata and point to tree objects</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-500">
                  <h4 className="font-semibold text-gray-800">Tag Objects</h4>
                  <p className="text-gray-600 text-sm">Provide human-readable names for commits</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Git's Workflow Philosophy</h2>
          
          <div className="space-y-6 mb-8">
            <div className="border-l-4 border-indigo-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Local-First Design</h3>
              <p className="text-gray-600 mb-3">
                Git is designed to work locally first. You can commit, branch, and merge without any network connection. 
                This makes Git extremely fast and allows you to work offline.
              </p>
              <div className="bg-indigo-50 p-4 rounded-sm">
                <p className="text-indigo-700 text-sm">
                  <strong>Benefit:</strong> You can work on a plane, in a coffee shop without WiFi, or anywhere else without 
                  losing the ability to version control your work.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Branching is Cheap</h3>
              <p className="text-gray-600 mb-3">
                In Git, creating a new branch is as simple as creating a new pointer to a commit. This makes branching 
                and merging a natural part of the daily workflow.
              </p>
              <div className="bg-green-50 p-4 rounded-sm">
                <p className="text-green-700 text-sm">
                  <strong>Benefit:</strong> You can create branches for experiments, features, or bug fixes without 
                  worrying about the overhead.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Everything is Local</h3>
              <p className="text-gray-600 mb-3">
                Git stores everything locally. When you clone a repository, you get a complete copy of the entire history. 
                This means you can work with the full history even when offline.
              </p>
              <div className="bg-purple-50 p-4 rounded-sm">
                <p className="text-purple-700 text-sm">
                  <strong>Benefit:</strong> You can view the complete history, search through commits, and understand 
                  the evolution of your codebase without needing network access.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Git's Security Model</h2>
          
          <div className="bg-red-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-red-800 mb-3">Cryptographic Integrity</h3>
            <p className="text-red-700 mb-4">
              Git uses SHA-1 hashes to identify every object in the repository. This means that if any part of the 
              repository is corrupted, Git will detect it immediately.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Content-Based Addressing</h4>
                <p className="text-gray-600 text-sm">
                  Every object is identified by its content hash, not by its location or name. This ensures that 
                  identical content is stored only once.
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Tamper Detection</h4>
                <p className="text-gray-600 text-sm">
                  Any change to a file, commit message, or any other object will result in a different hash, 
                  making it impossible to modify history undetected.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Git's Design Matters</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">For Developers</h3>
              <ul className="text-yellow-700 space-y-2 text-sm">
                <li>• Work offline without losing functionality</li>
                <li>• Experiment freely with branches</li>
                <li>• Trust that your data is safe</li>
                <li>• Understand the complete history</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">For Teams</h3>
              <ul className="text-blue-700 space-y-2 text-sm">
                <li>• Collaborate without conflicts</li>
                <li>• Maintain data integrity</li>
                <li>• Scale to large teams</li>
                <li>• Support complex workflows</li>
              </ul>
            </div>
          </div>

          <div className="bg-linear-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <div className="flex items-start">
              <Brain className="w-8 h-8 text-purple-600 mr-4 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-purple-800 mb-2">Understanding Git's Philosophy</h3>
                <p className="text-purple-700">
                  Git's design reflects a deep understanding of how software development actually works. It's built for 
                  the messy, non-linear, collaborative nature of real-world development. By understanding these principles, 
                  you can use Git more effectively and understand why certain commands work the way they do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
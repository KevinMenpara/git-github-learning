'use client';
import { BookOpen, Target, CheckCircle, AlertTriangle, Play, Users } from 'lucide-react';

export default function Exercises() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <BookOpen className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Exercises & Hands-on Practice</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Practice is essential for mastering Git and GitHub. These exercises provide hands-on experience with real-world scenarios, from basic operations to advanced workflows and troubleshooting.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Learning Through Practice</h2>
            <p className="text-gray-700 mb-4">
              These exercises are designed to reinforce your understanding of Git and GitHub concepts through practical application. Start with basic exercises and progress to more advanced scenarios.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Target className="w-6 h-6 text-purple-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Exercise Types</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Basic Git operations</li>
                  <li>• Branch management</li>
                  <li>• Collaboration scenarios</li>
                  <li>• Troubleshooting challenges</li>
                  <li>• Real project simulations</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Play className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Practice Levels</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Beginner (Basic concepts)</li>
                  <li>• Intermediate (Workflows)</li>
                  <li>• Advanced (Complex scenarios)</li>
                  <li>• Expert (Real-world challenges)</li>
                  <li>• Team collaboration</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Beginner Exercises</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Exercise 1: Basic Repository Setup</h3>
              <div className="text-green-700 space-y-3">
                <p><strong>Objective:</strong> Create a new repository and make your first commits.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create a new directory for your project</li>
                    <li>Initialize a Git repository</li>
                    <li>Create a README.md file with project description</li>
                    <li>Add and commit the README file</li>
                    <li>Create a GitHub repository</li>
                    <li>Push your local repository to GitHub</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> A working repository with proper documentation and remote connection.</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Exercise 2: Basic Branching</h3>
              <div className="text-blue-700 space-y-3">
                <p><strong>Objective:</strong> Learn to create and work with branches.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create a feature branch from main</li>
                    <li>Make changes to a file on the feature branch</li>
                    <li>Commit your changes</li>
                    <li>Switch back to main branch</li>
                    <li>Merge the feature branch into main</li>
                    <li>Delete the feature branch</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Understanding of branch creation, switching, and merging.</p>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Exercise 3: File Management</h3>
              <div className="text-purple-700 space-y-3">
                <p><strong>Objective:</strong> Practice adding, modifying, and removing files.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create multiple files with different content</li>
                    <li>Add all files to staging area</li>
                    <li>Commit files with descriptive message</li>
                    <li>Modify one file and commit changes</li>
                    <li>Remove a file and commit the deletion</li>
                    <li>View commit history and file changes</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Comfort with file lifecycle management in Git.</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Intermediate Exercises</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Exercise 4: Merge Conflicts</h3>
              <div className="text-orange-700 space-y-3">
                <p><strong>Objective:</strong> Learn to resolve merge conflicts.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create two branches from main</li>
                    <li>Modify the same file on both branches</li>
                    <li>Commit changes on both branches</li>
                    <li>Merge first branch into main</li>
                    <li>Attempt to merge second branch (will create conflict)</li>
                    <li>Resolve the conflict manually</li>
                    <li>Complete the merge</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Ability to identify and resolve merge conflicts.</p>
                </div>
              </div>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Exercise 5: Rebase vs Merge</h3>
              <div className="text-pink-700 space-y-3">
                <p><strong>Objective:</strong> Understand the difference between rebase and merge.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create a feature branch with multiple commits</li>
                    <li>Make changes to main branch</li>
                    <li>Merge main into feature branch</li>
                    <li>Create another feature branch</li>
                    <li>Rebase this branch onto main</li>
                    <li>Compare the resulting commit histories</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Understanding of when to use rebase vs merge.</p>
                </div>
              </div>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Exercise 6: Stashing and Cherry-picking</h3>
              <div className="text-indigo-700 space-y-3">
                <p><strong>Objective:</strong> Learn advanced Git techniques.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Make changes to working directory</li>
                    <li>Stash changes to switch branches</li>
                    <li>Apply stash on different branch</li>
                    <li>Create multiple commits on a branch</li>
                    <li>Cherry-pick specific commits to main</li>
                    <li>Use interactive rebase to clean up history</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Mastery of advanced Git operations.</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Exercises</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Exercise 7: Git Workflow Simulation</h3>
              <div className="text-red-700 space-y-3">
                <p><strong>Objective:</strong> Practice a complete Git workflow.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Set up a repository with main and develop branches</li>
                    <li>Create feature branches for different features</li>
                    <li>Implement features with multiple commits</li>
                    <li>Create pull requests (simulate with branches)</li>
                    <li>Review and merge features into develop</li>
                    <li>Create release branch from develop</li>
                    <li>Merge release into main and tag release</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Understanding of complete development workflow.</p>
                </div>
              </div>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Exercise 8: Troubleshooting Challenge</h3>
              <div className="text-teal-700 space-y-3">
                <p><strong>Objective:</strong> Practice debugging and recovery.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Intentionally create a "broken" repository state</li>
                    <li>Use git reflog to find lost commits</li>
                    <li>Recover deleted branches</li>
                    <li>Fix merge conflicts</li>
                    <li>Clean up repository history</li>
                    <li>Document recovery process</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Confidence in troubleshooting Git issues.</p>
                </div>
              </div>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Exercise 9: GitHub Integration</h3>
              <div className="text-cyan-700 space-y-3">
                <p><strong>Objective:</strong> Practice GitHub-specific features.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Create GitHub repository with proper settings</li>
                    <li>Set up branch protection rules</li>
                    <li>Create issues and labels</li>
                    <li>Create pull requests with descriptions</li>
                    <li>Use GitHub CLI for operations</li>
                    <li>Set up GitHub Actions workflow</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Proficiency with GitHub platform features.</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Team Collaboration Exercises</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Exercise 10: Multi-User Collaboration</h3>
              <div className="text-lime-700 space-y-3">
                <p><strong>Objective:</strong> Practice team collaboration scenarios.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Set up shared repository with multiple contributors</li>
                    <li>Coordinate feature development</li>
                    <li>Handle concurrent changes</li>
                    <li>Practice code review process</li>
                    <li>Resolve conflicts between team members</li>
                    <li>Maintain clean project history</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Experience with real team collaboration.</p>
                </div>
              </div>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Exercise 11: Open Source Contribution</h3>
              <div className="text-amber-700 space-y-3">
                <p><strong>Objective:</strong> Practice contributing to open source projects.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Tasks:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Fork a public repository</li>
                    <li>Clone your fork locally</li>
                    <li>Create feature branch for contribution</li>
                    <li>Make meaningful changes</li>
                    <li>Write proper commit messages</li>
                    <li>Create pull request with description</li>
                    <li>Respond to review feedback</li>
                  </ol>
                </div>
                <div className="bg-yellow-50 p-3 rounded-sm">
                  <p className="text-sm"><strong>Expected Outcome:</strong> Understanding of open source contribution workflow.</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Real Project Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Scenario 1: Web Application Development</h3>
              <div className="text-gray-700 space-y-3">
                <p><strong>Objective:</strong> Simulate real web application development workflow.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Project Setup:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Create a simple web application (HTML, CSS, JavaScript)</li>
                    <li>Set up proper project structure</li>
                    <li>Implement feature branches for different components</li>
                    <li>Use semantic versioning for releases</li>
                    <li>Set up automated testing and deployment</li>
                    <li>Maintain documentation and changelog</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Scenario 2: Library Development</h3>
              <div className="text-blue-700 space-y-3">
                <p><strong>Objective:</strong> Practice library/package development workflow.</p>
                <div className="bg-white p-4 rounded-sm">
                  <h4 className="font-semibold mb-2">Project Setup:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Create a reusable library or package</li>
                    <li>Set up proper versioning and releases</li>
                    <li>Implement comprehensive testing</li>
                    <li>Use semantic versioning</li>
                    <li>Create documentation and examples</li>
                    <li>Set up CI/CD pipeline</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Exercise Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Start with basic exercises and progress gradually</li>
                  <li>• Practice regularly to build muscle memory</li>
                  <li>• Document your learning process</li>
                  <li>• Experiment with different approaches</li>
                  <li>• Use real projects for advanced scenarios</li>
                  <li>• Collaborate with others for team exercises</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Tips for Success</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Don't rush through exercises - take time to understand</li>
                  <li>• Use safe environments for experimentation</li>
                  <li>• Practice troubleshooting when things go wrong</li>
                  <li>• Build a portfolio of completed exercises</li>
                  <li>• Seek help from community when stuck</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
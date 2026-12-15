import { Layers, FileText, CheckSquare, Square, ArrowRight, GitCommit, Eye, EyeOff } from 'lucide-react';

export default function StagingArea() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Layers className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Staging Area Deep Dive</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            The staging area (also called the index) is one of Git's most powerful features. It acts as a buffer between 
            your working directory and the repository, allowing you to craft commits with precision.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is the Staging Area?</h2>
            <p className="text-gray-700 mb-4">
              The staging area is a temporary storage area that holds changes you want to include in your next commit. 
              It's like a "preparation area" where you can review and organize your changes before committing them.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-sm text-center">
                <div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto mb-2"></div>
                <h4 className="font-semibold text-gray-800">Working Directory</h4>
                <p className="text-gray-600 text-sm">Your actual files</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <ArrowRight className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Staging Area</h4>
                <p className="text-gray-600 text-sm">Preparation zone</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <div className="w-6 h-6 bg-green-500 rounded-full mx-auto mb-2"></div>
                <h4 className="font-semibold text-gray-800">Repository</h4>
                <p className="text-gray-600 text-sm">Git history</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Staging Area Commands</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Adding Files to Staging</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage specific file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage multiple files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add file1.txt file2.txt file3.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add .</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all tracked files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -u</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Interactive staging:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -i</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Removing Files from Staging</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Unstage specific file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git reset HEAD filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Unstage all files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git reset HEAD</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Unstage with restore (Git 2.23+):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git restore --staged filename.txt</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Viewing Staging Area</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show staged changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --cached</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show staged vs working directory:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --staged</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show status with staging info:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git status</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show what's staged:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --cached --name-only</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Staging Techniques</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Partial File Staging</h3>
              <p className="text-yellow-700 mb-4">
                Stage only specific parts of a file, not the entire file.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Interactive patch mode:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -p filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage specific lines:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -e filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Interactive staging menu:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -i</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Staging with Patterns</h3>
              <p className="text-indigo-700 mb-4">
                Use patterns to stage multiple files that match certain criteria.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all JavaScript files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add *.js</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all files in a directory:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add src/</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all modified files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -m</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage all new files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -N</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Staging Removed Files</h3>
              <p className="text-red-700 mb-4">
                Stage file deletions and renames properly.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-red-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage file deletion:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git rm filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage file rename:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git mv oldname.txt newname.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage deletion but keep file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git rm --cached filename.txt</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Staging Area Workflows</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Commit-Crafting Workflow</h3>
              <p className="text-green-700 mb-4">
                Use the staging area to create logical, focused commits.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">1</div>
                    <span className="text-green-700">Make changes to multiple files</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">2</div>
                    <span className="text-green-700">Stage related changes together</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">3</div>
                    <span className="text-green-700">Commit with descriptive message</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">4</div>
                    <span className="text-green-700">Repeat for different logical changes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Selective Staging</h3>
              <p className="text-blue-700 mb-4">
                Stage only the changes you want to commit, leaving others for later.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage specific hunks:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git add -p</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Review what's staged:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --cached</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Unstage if needed:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git reset HEAD filename.txt</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Staging Area vs Working Directory</h2>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Understanding the Differences</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Working Directory</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Contains your actual files</li>
                  <li>• Changes are not tracked by Git</li>
                  <li>• Can be in various states (modified, untracked)</li>
                  <li>• Use <code>git diff</code> to see changes</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Staging Area</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Contains changes ready for commit</li>
                  <li>• Changes are tracked by Git</li>
                  <li>• Acts as a preparation zone</li>
                  <li>• Use <code>git diff --cached</code> to see changes</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Staging Scenarios</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Scenario 1: Multiple Features in One File</h3>
              <p className="text-purple-700 text-sm mb-3">
                You've made changes to implement two different features in the same file, but want to commit them separately.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Solution:</strong> Use <code>git add -p filename.txt</code> to stage changes selectively</p>
                  <p><strong>Process:</strong> Git will show each hunk and ask if you want to stage it</p>
                  <p><strong>Result:</strong> You can commit one feature, then stage and commit the other</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">Scenario 2: Debugging Changes Mixed with Features</h3>
              <p className="text-indigo-700 text-sm mb-3">
                You have debugging code mixed with actual feature changes that you want to separate.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Solution:</strong> Use interactive staging to carefully select what to commit</p>
                  <p><strong>Process:</strong> Stage only the feature changes, commit them, then handle debugging separately</p>
                  <p><strong>Result:</strong> Clean commit history with logical separation</p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Scenario 3: Accidentally Staged Wrong Files</h3>
              <p className="text-green-700 text-sm mb-3">
                You staged some files but realized you don't want to commit them yet.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Solution:</strong> Use <code>git reset HEAD filename.txt</code> to unstage</p>
                  <p><strong>Process:</strong> The file returns to modified state but changes are preserved</p>
                  <p><strong>Result:</strong> You can stage the correct files and commit</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-sm">
            <div className="flex">
              <CheckSquare className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Staging Area Best Practices</h3>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Use staging to create logical, focused commits</li>
                  <li>• Review staged changes before committing</li>
                  <li>• Use interactive staging for complex scenarios</li>
                  <li>• Don't be afraid to unstage and restage</li>
                  <li>• Use staging to separate unrelated changes</li>
                  <li>• Keep commits atomic and meaningful</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
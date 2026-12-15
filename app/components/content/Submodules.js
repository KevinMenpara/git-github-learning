import { FolderGit2, GitBranch, GitCommit, AlertTriangle, CheckCircle, Plus, Trash } from 'lucide-react';

export default function Submodules() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <FolderGit2 className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Submodules</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Submodules allow you to keep a Git repository as a subdirectory of another Git repository. This is useful for including external libraries, documentation, or other projects within your main project.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Submodules?</h2>
            <p className="text-gray-700 mb-4">
              A submodule is a Git repository within another Git repository. The parent repository tracks the specific commit of the submodule, not the latest version.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Plus className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Uses</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• External libraries and dependencies</li>
                  <li>• Documentation repositories</li>
                  <li>• Shared components across projects</li>
                  <li>• Third-party tools and scripts</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <AlertTriangle className="w-6 h-6 text-yellow-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Challenges</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Complex workflow management</li>
                  <li>• Potential for version conflicts</li>
                  <li>• Difficult to update and maintain</li>
                  <li>• Team coordination required</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic Submodule Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Adding a Submodule</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git submodule add &lt;repository-url&gt; &lt;path&gt;</code></li>
                <li>• <code>git submodule add --branch &lt;branch&gt; &lt;url&gt; &lt;path&gt;</code></li>
                <li>• <code>git submodule add --name &lt;name&gt; &lt;url&gt; &lt;path&gt;</code></li>
                <li>• Creates <code>.gitmodules</code> file to track submodule info</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Cloning with Submodules</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git clone --recursive &lt;repository-url&gt;</code></li>
                <li>• <code>git clone --recurse-submodules &lt;repository-url&gt;</code></li>
                <li>• <code>git submodule update --init --recursive</code> (after clone)</li>
                <li>• <code>git submodule update --init</code> (initialize submodules)</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Updating Submodules</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git submodule update --remote</code> (update to latest)</li>
                <li>• <code>git submodule update --remote &lt;submodule-name&gt;</code></li>
                <li>• <code>git submodule foreach git pull origin main</code></li>
                <li>• <code>git submodule update</code> (checkout tracked commit)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Submodule Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Working with Submodules</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git submodule status</code> (check submodule state)</li>
                <li>• <code>git submodule foreach 'git status'</code> (status of all submodules)</li>
                <li>• <code>git submodule deinit &lt;path&gt;</code> (remove submodule)</li>
                <li>• <code>git submodule sync</code> (sync .gitmodules with config)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Submodule Configuration</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git config submodule.&lt;name&gt;.branch &lt;branch&gt;</code></li>
                <li>• <code>git config submodule.&lt;name&gt;.update &lt;strategy&gt;</code></li>
                <li>• <code>git config submodule.&lt;name&gt;.ignore &lt;ignore&gt;</code></li>
                <li>• <code>git config submodule.&lt;name&gt;.active &lt;bool&gt;</code></li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Submodule Update Strategies</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>checkout</code> (default, checkout specific commit)</li>
                <li>• <code>rebase</code> (rebase local changes)</li>
                <li>• <code>merge</code> (merge remote changes)</li>
                <li>• <code>none</code> (don't update)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Troubleshooting Submodules</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git submodule update --force</code> (force update)</li>
                <li>• <code>git submodule update --init --force</code> (force init)</li>
                <li>• <code>git submodule foreach git reset --hard</code> (reset all submodules)</li>
                <li>• <code>git submodule foreach git clean -fd</code> (clean all submodules)</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Submodule in Submodule</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git submodule add --recursive &lt;url&gt; &lt;path&gt;</code></li>
                <li>• <code>git submodule update --init --recursive</code></li>
                <li>• <code>git submodule foreach --recursive 'git pull'</code></li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Converting Submodule to Regular Directory</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>git submodule deinit &lt;path&gt;</code></li>
                <li>• <code>git rm &lt;path&gt;</code></li>
                <li>• <code>rm -rf .git/modules/&lt;path&gt;</code></li>
                <li>• <code>git commit -m "Remove submodule"</code></li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Document submodule usage in README</li>
                  <li>• Use specific commit hashes, not branches</li>
                  <li>• Regularly update submodules</li>
                  <li>• Test submodule changes before committing</li>
                  <li>• Consider alternatives like Git subtrees or package managers</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Caveats</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Submodules can make repository management complex</li>
                  <li>• Team members must understand submodule workflow</li>
                  <li>• CI/CD pipelines need special handling for submodules</li>
                  <li>• Submodules can become outdated if not maintained</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
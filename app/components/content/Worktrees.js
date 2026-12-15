import { FolderTree, GitBranch, GitCommit, Plus, Trash, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Worktrees() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <FolderTree className="w-8 h-8 text-indigo-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Worktrees</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git worktrees allow you to check out multiple branches simultaneously in separate directories. This is useful for working on multiple features, comparing branches, or running different versions of your code.
          </p>

          <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Worktrees?</h2>
            <p className="text-gray-700 mb-4">
              A worktree is a separate working directory that shares the same Git repository. Unlike branches, which are checked out in the same directory, worktrees allow you to have multiple working directories for different branches.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Plus className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Benefits</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Work on multiple branches simultaneously</li>
                  <li>• Compare branches side by side</li>
                  <li>• Run different versions of your code</li>
                  <li>• Avoid stashing and switching branches</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <AlertTriangle className="w-6 h-6 text-yellow-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Limitations</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Cannot check out the same branch twice</li>
                  <li>• Limited to one worktree per branch</li>
                  <li>• Requires careful management</li>
                  <li>• May confuse team members</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic Worktree Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Creating Worktrees</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git worktree add &lt;path&gt; &lt;branch&gt;</code></li>
                <li>• <code>git worktree add -b &lt;new-branch&gt; &lt;path&gt; &lt;start-point&gt;</code></li>
                <li>• <code>git worktree add --detach &lt;path&gt; &lt;commit&gt;</code></li>
                <li>• <code>git worktree add --track -b &lt;branch&gt; &lt;path&gt; &lt;remote&gt;/&lt;branch&gt;</code></li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Managing Worktrees</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git worktree list</code> (list all worktrees)</li>
                <li>• <code>git worktree list --porcelain</code> (machine-readable output)</li>
                <li>• <code>git worktree prune</code> (remove stale worktrees)</li>
                <li>• <code>git worktree remove &lt;path&gt;</code> (remove worktree)</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Working with Worktrees</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>cd &lt;worktree-path&gt;</code> (switch to worktree)</li>
                <li>• <code>git status</code> (check status in worktree)</li>
                <li>• <code>git log --oneline</code> (view commits in worktree)</li>
                <li>• <code>git diff</code> (view changes in worktree)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Worktree Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Worktree Configuration</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git config worktree.prefix &lt;prefix&gt;</code> (set worktree prefix)</li>
                <li>• <code>git config worktree.auto-prune &lt;bool&gt;</code> (auto-prune stale worktrees)</li>
                <li>• <code>git config worktree.auto-prune-expire &lt;time&gt;</code> (set prune expiration)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Worktree with Submodules</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git worktree add --recurse-submodules &lt;path&gt; &lt;branch&gt;</code></li>
                <li>• <code>git worktree update --recurse-submodules</code></li>
                <li>• <code>git worktree foreach --recursive 'git submodule update'</code></li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Worktree Locking</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git worktree lock &lt;path&gt;</code> (lock worktree)</li>
                <li>• <code>git worktree unlock &lt;path&gt;</code> (unlock worktree)</li>
                <li>• <code>git worktree remove --force &lt;path&gt;</code> (force remove locked worktree)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Troubleshooting Worktrees</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git worktree repair &lt;path&gt;</code> (repair corrupted worktree)</li>
                <li>• <code>git worktree move &lt;old-path&gt; &lt;new-path&gt;</code> (move worktree)</li>
                <li>• <code>git worktree remove --force &lt;path&gt;</code> (force remove)</li>
                <li>• <code>git worktree prune --expire &lt;time&gt;</code> (prune with custom expiration)</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Worktree with Bare Repositories</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git worktree add &lt;path&gt; &lt;branch&gt;</code> (from bare repo)</li>
                <li>• <code>git worktree list</code> (list worktrees in bare repo)</li>
                <li>• <code>git worktree remove &lt;path&gt;</code> (remove from bare repo)</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Worktree Scripts and Automation</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>git worktree foreach 'git pull'</code> (update all worktrees)</li>
                <li>• <code>git worktree foreach 'git status --porcelain'</code> (check all worktrees)</li>
                <li>• <code>git worktree foreach 'git log --oneline -1'</code> (show latest commit in each)</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use descriptive paths for worktrees</li>
                  <li>• Regularly prune stale worktrees</li>
                  <li>• Document worktree usage for your team</li>
                  <li>• Use worktrees for temporary work, not long-term development</li>
                  <li>• Consider using worktrees for CI/CD environments</li>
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
                  <li>• Worktrees can consume significant disk space</li>
                  <li>• Stale worktrees can cause confusion</li>
                  <li>• Some Git operations may not work as expected in worktrees</li>
                  <li>• Team members may not be familiar with worktree workflow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
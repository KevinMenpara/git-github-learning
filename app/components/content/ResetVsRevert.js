import { RefreshCw, RotateCcw, GitCommit, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ResetVsRevert() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <RefreshCw className="w-8 h-8 text-orange-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Reset vs Revert</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            <strong>git reset</strong> and <strong>git revert</strong> are both used to undo changes, but they work very differently. Understanding when and how to use each is crucial for safe recovery and collaboration.
          </p>

          <div className="bg-linear-to-r from-orange-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">git reset</h2>
            <p className="text-orange-700 mb-4">
              Moves the current branch pointer to a specified commit. Can modify the working directory and staging area, depending on the mode.
            </p>
            <ul className="text-orange-700 space-y-2">
              <li>• <code>git reset --soft HEAD~1</code> (move HEAD, keep changes staged)</li>
              <li>• <code>git reset --mixed HEAD~1</code> (move HEAD, unstage changes)</li>
              <li>• <code>git reset --hard HEAD~1</code> (move HEAD, discard all changes)</li>
            </ul>
          </div>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">git revert</h2>
            <p className="text-blue-700 mb-4">
              Creates a new commit that undoes the changes introduced by a previous commit. Safe for shared branches.
            </p>
            <ul className="text-blue-700 space-y-2">
              <li>• <code>git revert HEAD</code> (revert last commit)</li>
              <li>• <code>git revert commit-hash</code> (revert specific commit)</li>
              <li>• <code>git revert A..B</code> (revert a range of commits)</li>
              <li>• <code>git revert --no-commit HEAD~3..HEAD</code> (stage reverts, commit later)</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">When to Use Each</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Use <code>reset</code> for:</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Local, unpublished changes</li>
                <li>• Cleaning up commit history before pushing</li>
                <li>• Moving HEAD and staging area</li>
                <li>• Discarding unwanted changes</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Use <code>revert</code> for:</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Undoing changes in shared/public branches</li>
                <li>• Creating a clear history of what was undone</li>
                <li>• Avoiding rewriting history</li>
                <li>• Reverting merges (with <code>-m</code> option)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Reverting a Merge Commit</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git revert -m 1 &lt;merge-commit-hash&gt;</code> (specify parent)</li>
                <li>• May require manual conflict resolution</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Undoing a Reset</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Use <code>git reflog</code> to find previous HEAD</li>
                <li>• <code>git reset --hard &lt;commit&gt;</code> to restore</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use <code>reset</code> for local changes, <code>revert</code> for shared history</li>
                  <li>• Always check <code>git status</code> before resetting</li>
                  <li>• Use <code>reflog</code> to recover from mistakes</li>
                  <li>• Communicate with your team before rewriting history</li>
                  <li>• Document reverts in commit messages</li>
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
                  <li>• <code>reset</code> can permanently delete changes</li>
                  <li>• <code>revert</code> can create complex history if overused</li>
                  <li>• Always double-check commit hashes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
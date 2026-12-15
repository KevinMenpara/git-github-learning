import { Star, GitCommit, GitBranch, ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';

export default function CherryPicking() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Star className="w-8 h-8 text-yellow-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Cherry Picking</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Cherry-picking lets you apply specific commits from one branch onto another. It's a powerful tool for selective integration, hotfixes, and advanced workflows.
          </p>

          <div className="bg-linear-to-r from-yellow-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Cherry-Picking?</h2>
            <p className="text-gray-700 mb-4">
              Cherry-picking copies a commit from one branch and applies it to another. Unlike merging or rebasing, it doesn't bring the full branch history—just the selected commit(s).
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitCommit className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Uses</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Hotfixes to production</li>
                  <li>• Backporting features or fixes</li>
                  <li>• Selective bugfix application</li>
                  <li>• Applying changes across long-lived branches</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Rare Scenarios</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Cherry-picking merge commits</li>
                  <li>• Resolving conflicts during cherry-pick</li>
                  <li>• Cherry-picking across unrelated histories</li>
                  <li>• Using cherry-pick in rebase workflows</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">How to Cherry-Pick</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Basic Usage</h3>
              <ol className="list-decimal ml-6 text-yellow-700 space-y-2">
                <li>Find the commit hash you want to cherry-pick (<code>git log</code>)</li>
                <li>Switch to the target branch (<code>git checkout main</code>)</li>
                <li>Run <code>git cherry-pick &lt;commit-hash&gt;</code></li>
                <li>Resolve any conflicts, if necessary</li>
                <li>Commit the changes (if not auto-committed)</li>
              </ol>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Multiple Commits</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git cherry-pick commit1 commit2 commit3</code></li>
                <li>• <code>git cherry-pick A..B</code> (all commits after A up to B, exclusive of A, inclusive of B)</li>
                <li>• <code>git cherry-pick --continue</code> (after resolving conflicts)</li>
                <li>• <code>git cherry-pick --abort</code> (cancel cherry-pick)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Cherry-Picking</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Cherry-Picking Merge Commits</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git cherry-pick -m 1 &lt;merge-commit-hash&gt;</code> (specify parent number)</li>
                <li>• May require manual conflict resolution</li>
                <li>• Useful for backporting merged features</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Cherry-Picking Across Repositories</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Add remote: <code>git remote add other-repo &lt;url&gt;</code></li>
                <li>• Fetch: <code>git fetch other-repo</code></li>
                <li>• Cherry-pick: <code>git cherry-pick &lt;commit-hash&gt;</code></li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Conflict Resolution During Cherry-Pick</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Use <code>git status</code> to see conflicted files</li>
                <li>• Edit files to resolve conflicts</li>
                <li>• <code>git add filename</code> after resolving</li>
                <li>• <code>git cherry-pick --continue</code> to finish</li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Best Practices</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Use cherry-pick for targeted fixes, not regular workflow</li>
                  <li>• Document cherry-picked commits in PRs/issues</li>
                  <li>• Avoid cherry-picking large or complex merges</li>
                  <li>• Communicate with your team when cherry-picking</li>
                  <li>• Use <code>--signoff</code> for DCO compliance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
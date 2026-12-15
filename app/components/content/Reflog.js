import { RotateCcw, GitCommit, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Reflog() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <RotateCcw className="w-8 h-8 text-indigo-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Reflog & Recovery</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            <strong>git reflog</strong> is a powerful tool for recovering lost commits, branches, and history. It records every change to HEAD and branch tips, even those not visible in <code>git log</code>.
          </p>

          <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is the Reflog?</h2>
            <p className="text-gray-700 mb-4">
              The reflog is a local log of all changes to the tip of branches and HEAD. It allows you to recover lost commits, undo resets, and find orphaned work.
            </p>
            <ul className="text-indigo-700 space-y-2">
              <li>• <code>git reflog</code> shows recent HEAD changes</li>
              <li>• <code>git reflog branch-name</code> shows changes for a branch</li>
              <li>• <code>git reflog expire</code> manages reflog expiration</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Recovery Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Undoing a Hard Reset</h3>
              <ol className="list-decimal ml-6 text-green-700 space-y-2">
                <li>Run <code>git reflog</code> to find the commit before reset</li>
                <li>Checkout or reset to that commit: <code>git reset --hard &lt;commit&gt;</code></li>
              </ol>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Recovering Deleted Branches</h3>
              <ol className="list-decimal ml-6 text-blue-700 space-y-2">
                <li>Run <code>git reflog</code> to find the branch tip</li>
                <li>Recreate the branch: <code>git branch branch-name &lt;commit&gt;</code></li>
              </ol>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Finding Lost Commits</h3>
              <ol className="list-decimal ml-6 text-yellow-700 space-y-2">
                <li>Run <code>git reflog</code> to find the lost commit</li>
                <li>Checkout or cherry-pick the commit as needed</li>
              </ol>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Reflog Usage</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Reflog Expiry & Cleanup</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git reflog expire --expire=30.days refs/heads/main</code></li>
                <li>• <code>git gc --prune=now</code> to clean up unreachable objects</li>
                <li>• <code>git reflog show --date=iso</code> for detailed timestamps</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Reflog in Bare Repositories</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git reflog show --all</code> to see all refs</li>
                <li>• <code>git reflog expire --expire=all</code> to expire all entries</li>
                <li>• <code>git reflog show refs/remotes/origin/main</code> for remote tracking</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use reflog for all recovery scenarios</li>
                  <li>• Clean up reflog regularly in large repos</li>
                  <li>• Document recovery steps for your team</li>
                  <li>• Remember reflog is local (not shared)</li>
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
                  <li>• Reflog is not shared with remotes</li>
                  <li>• Reflog entries expire (default 90 days)</li>
                  <li>• Not available in shallow clones</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
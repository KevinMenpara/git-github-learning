import { RotateCcw, LifeBuoy, AlertTriangle, CheckCircle, GitCommit, GitBranch } from 'lucide-react';

export default function RecoveryTechniques() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <LifeBuoy className="w-8 h-8 text-pink-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Recovery Techniques</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git offers powerful tools for recovering lost work, undoing mistakes, and restoring previous states. This guide covers common, rare, and advanced recovery scenarios.
          </p>

          <div className="bg-linear-to-r from-pink-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Recovery Scenarios</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitCommit className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Recovering Lost Commits</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• <code>git reflog</code> to find lost commits</li>
                  <li>• <code>git cherry-pick &lt;commit&gt;</code> to restore</li>
                  <li>• <code>git branch recovered &lt;commit&gt;</code> to create new branch</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Restoring Deleted Branches</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• <code>git reflog</code> to find branch tip</li>
                  <li>• <code>git branch branch-name &lt;commit&gt;</code> to recreate</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Recovery Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Undoing a Merge</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git reset --hard HEAD~1</code> (if not pushed)</li>
                <li>• <code>git revert -m 1 &lt;merge-commit&gt;</code> (if pushed)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Recovering from a Hard Reset</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git reflog</code> to find previous HEAD</li>
                <li>• <code>git reset --hard &lt;commit&gt;</code> to restore</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Restoring Staged/Unstaged Changes</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git fsck --lost-found</code> to find dangling blobs</li>
                <li>• <code>git stash</code> to save/restore changes</li>
                <li>• <code>git checkout -- filename</code> to restore file</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Recovering from a Force Push</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git reflog origin/main</code> to find previous state</li>
                <li>• <code>git push origin &lt;commit&gt;:main</code> to restore</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use <code>git reflog</code> for all recovery</li>
                  <li>• Communicate with your team before force-pushing</li>
                  <li>• Document recovery steps for future reference</li>
                  <li>• Practice recovery in a test repo</li>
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
                  <li>• Not all lost work is recoverable</li>
                  <li>• Reflog is local, not shared</li>
                  <li>• Practice recovery before disaster strikes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
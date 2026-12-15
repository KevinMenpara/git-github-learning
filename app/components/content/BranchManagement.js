import { GitBranch, GitMerge, GitCommit, Plus, Trash, Edit, ArrowRight, ArrowLeft, CheckCircle, AlertTriangle } from 'lucide-react';

export default function BranchManagement() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitBranch className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Branch Management</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Branches are a core feature of Git, enabling parallel development, experimentation, and collaboration. Mastering branch management is essential for effective version control.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Branch Basics</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Plus className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Creating Branches</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• <code>git branch feature-x</code></li>
                  <li>• <code>git checkout -b feature-x</code></li>
                  <li>• <code>git switch -c feature-x</code> (Git 2.23+)</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <ArrowRight className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Switching Branches</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• <code>git checkout branch-name</code></li>
                  <li>• <code>git switch branch-name</code> (Git 2.23+)</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Renaming & Deleting Branches</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Renaming Branches</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git branch -m old-name new-name</code></li>
                <li>• <code>git branch --move old-name new-name</code></li>
                <li>• <code>git push origin :old-name new-name</code> (update remote)</li>
                <li>• <code>git push origin -u new-name</code> (set upstream)</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Deleting Branches</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git branch -d branch-name</code> (safe delete, merged only)</li>
                <li>• <code>git branch -D branch-name</code> (force delete)</li>
                <li>• <code>git push origin --delete branch-name</code> (delete remote)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Listing & Inspecting Branches</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Listing Branches</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git branch</code> (local)</li>
                <li>• <code>git branch -a</code> (all)</li>
                <li>• <code>git branch -r</code> (remote)</li>
                <li>• <code>git show-branch</code></li>
                <li>• <code>git branch --merged</code> / <code>--no-merged</code></li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Inspecting Branches</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git log branch-name</code></li>
                <li>• <code>git log branch1..branch2</code> (compare)</li>
                <li>• <code>git diff branch1..branch2</code></li>
                <li>• <code>git reflog branch-name</code></li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Tracking & Upstream Branches</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Tracking Branches</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git branch -u origin/branch-name</code></li>
                <li>• <code>git push -u origin branch-name</code></li>
                <li>• <code>git branch --set-upstream-to=origin/branch-name</code></li>
                <li>• <code>git status</code> shows tracking info</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Detached HEAD State</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git checkout commit-hash</code></li>
                <li>• <code>git switch --detach commit-hash</code></li>
                <li>• <code>git checkout --detach</code></li>
                <li>• <code>git checkout tag-name</code></li>
                <li>• <code>git status</code> shows detached HEAD</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Branch Management</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Orphan Branches</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git checkout --orphan new-branch</code></li>
                <li>• <code>git switch --orphan new-branch</code> (Git 2.23+)</li>
                <li>• Useful for GitHub Pages, documentation, etc.</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Pruning Branches</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git fetch --prune</code></li>
                <li>• <code>git remote prune origin</code></li>
                <li>• <code>git branch --merged | xargs git branch -d</code></li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Name branches descriptively (feature/login, bugfix/typo, etc.)</li>
                  <li>• Delete merged branches regularly</li>
                  <li>• Use tracking branches for collaboration</li>
                  <li>• Avoid long-lived branches</li>
                  <li>• Document branch policies for your team</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
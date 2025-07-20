import { Zap, Trash, GitCommit, GitBranch, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Cleanup() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Zap className="w-8 h-8 text-yellow-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Repository Cleanup</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Over time, repositories can accumulate unnecessary files, branches, and objects. Git provides tools for cleaning up and optimizing your repository, including advanced and rarely used options.
          </p>

          <div className="bg-gradient-to-r from-yellow-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Cleaning Up Branches</h2>
            <ul className="text-yellow-700 space-y-2">
              <li>• <code>git branch --merged</code> (list merged branches)</li>
              <li>• <code>git branch -d branch-name</code> (delete merged branch)</li>
              <li>• <code>git branch -D branch-name</code> (force delete branch)</li>
              <li>• <code>git fetch --prune</code> (remove deleted remote branches)</li>
              <li>• <code>git remote prune origin</code> (prune all remotes)</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Cleaning Up Untracked Files</h2>
            <ul className="text-blue-700 space-y-2">
              <li>• <code>git clean -n</code> (dry run)</li>
              <li>• <code>git clean -f</code> (remove untracked files)</li>
              <li>• <code>git clean -fd</code> (remove untracked files and directories)</li>
              <li>• <code>git clean -fx</code> (remove ignored files)</li>
              <li>• <code>git clean -X</code> (remove only ignored files)</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-purple-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Garbage Collection & Optimization</h2>
            <ul className="text-green-700 space-y-2">
              <li>• <code>git gc</code> (run garbage collection)</li>
              <li>• <code>git gc --aggressive</code> (more thorough cleanup)</li>
              <li>• <code>git prune</code> (remove unreachable objects)</li>
              <li>• <code>git fsck</code> (check repository integrity)</li>
              <li>• <code>git repack</code> (optimize object storage)</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Cleanup</h2>
            <ul className="text-purple-700 space-y-2">
              <li>• <code>git reflog expire --expire=30.days</code> (expire old reflog entries)</li>
              <li>• <code>git gc --prune=now</code> (prune immediately)</li>
              <li>• <code>git filter-branch</code> (rewrite history, remove sensitive data)</li>
              <li>• <code>git filter-repo</code> (advanced history rewriting)</li>
              <li>• <code>git update-ref -d</code> (delete refs manually)</li>
            </ul>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Clean up merged branches regularly</li>
                  <li>• Use <code>git clean -n</code> before deleting files</li>
                  <li>• Run <code>git gc</code> periodically</li>
                  <li>• Document cleanup procedures for your team</li>
                  <li>• Use advanced tools with caution</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Caveats</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• <code>git clean</code> and <code>git reset --hard</code> are destructive</li>
                  <li>• <code>git filter-branch</code> and <code>filter-repo</code> rewrite history</li>
                  <li>• Always backup before major cleanup</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
import { Search, GitCommit, GitBranch, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Bisect() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Search className="w-8 h-8 text-pink-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Bisect</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            <strong>git bisect</strong> is a powerful tool for finding the commit that introduced a bug. It uses binary search to quickly narrow down the culprit, even in large repositories.
          </p>

          <div className="bg-linear-to-r from-pink-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">How Bisect Works</h2>
            <ol className="list-decimal ml-6 text-pink-700 space-y-2">
              <li>Mark a known good commit: <code>git bisect start</code> then <code>git bisect good &lt;commit&gt;</code></li>
              <li>Mark a known bad commit: <code>git bisect bad &lt;commit&gt;</code></li>
              <li>Git checks out a commit halfway between good and bad</li>
              <li>You test and mark each commit as good or bad</li>
              <li>Repeat until the first bad commit is found</li>
            </ol>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bisect Commands</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Basic Commands</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git bisect start</code></li>
                <li>• <code>git bisect good &lt;commit&gt;</code></li>
                <li>• <code>git bisect bad &lt;commit&gt;</code></li>
                <li>• <code>git bisect reset</code> (return to original state)</li>
                <li>• <code>git bisect log</code> (show bisect session)</li>
                <li>• <code>git bisect visualize</code> (open in gitk)</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Automating Bisect</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git bisect run ./test-script.sh</code> (automate testing)</li>
                <li>• Script should exit 0 for good, non-zero for bad</li>
                <li>• Useful for large codebases or reproducible bugs</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Advanced Scenarios</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Bisecting across merges</li>
                <li>• Bisecting in submodules</li>
                <li>• Using <code>git bisect skip</code> for untestable commits</li>
                <li>• Bisecting with custom test scripts</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Best Practices</h2>
          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Tips for Effective Bisecting</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Always reset after bisecting</li>
                  <li>• Use automation for complex bugs</li>
                  <li>• Document the bisect process in issues/PRs</li>
                  <li>• Use <code>git bisect skip</code> for untestable commits</li>
                  <li>• Use <code>git bisect visualize</code> for graphical view</li>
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
                  <li>• Bisecting can be time-consuming for large histories</li>
                  <li>• Not all bugs are easily reproducible</li>
                  <li>• Automated scripts must be reliable</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
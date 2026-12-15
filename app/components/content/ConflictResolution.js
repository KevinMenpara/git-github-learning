import { AlertTriangle, GitMerge, GitBranch, FileText, Edit, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

export default function ConflictResolution() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Conflict Resolution</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Merge conflicts are a natural part of collaborative development. Understanding how to resolve them efficiently is a key Git skill. This guide covers common, rare, and advanced conflict scenarios.
          </p>

          <div className="bg-linear-to-r from-red-50 to-yellow-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is a Merge Conflict?</h2>
            <p className="text-gray-700 mb-4">
              A merge conflict occurs when Git cannot automatically reconcile differences between two commits. This usually happens when two branches modify the same line in a file, or when one branch deletes a file that another branch modifies.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitMerge className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Causes</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Simultaneous edits to the same line</li>
                  <li>• One branch deletes, another edits</li>
                  <li>• File renames and edits</li>
                  <li>• Binary file changes</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Rare Scenarios</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Submodule conflicts</li>
                  <li>• Worktree conflicts</li>
                  <li>• Conflicts in .gitattributes or .gitmodules</li>
                  <li>• Merge driver or filter conflicts</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">How to Resolve Conflicts</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Step-by-Step Resolution</h3>
              <ol className="list-decimal ml-6 text-yellow-700 space-y-2">
                <li>Run <code>git status</code> to see which files are conflicted</li>
                <li>Open conflicted files and look for <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> markers</li>
                <li>Edit the file to resolve the conflict</li>
                <li>Remove conflict markers and keep the correct code</li>
                <li>Stage the resolved file: <code>git add filename</code></li>
                <li>Continue the merge or rebase: <code>git merge --continue</code> or <code>git rebase --continue</code></li>
              </ol>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Visualizing Conflicts</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git status</code> shows conflicted files</li>
                <li>• <code>git diff</code> shows conflict regions</li>
                <li>• <code>git log --merge</code> shows commits causing conflicts</li>
                <li>• Use GUI tools (VS Code, Meld, KDiff3, etc.) for easier resolution</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Conflict Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Binary File Conflicts</h3>
              <p className="text-purple-700 mb-4">Git cannot automatically merge binary files. You must choose which version to keep or use a custom merge driver.</p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div><p className="text-sm font-semibold text-gray-800">Keep our version:</p><code className="text-xs bg-gray-100 p-2 rounded-sm block">git checkout --ours filename.bin</code></div>
                  <div><p className="text-sm font-semibold text-gray-800">Keep their version:</p><code className="text-xs bg-gray-100 p-2 rounded-sm block">git checkout --theirs filename.bin</code></div>
                </div>
              </div>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Submodule & Worktree Conflicts</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Use <code>git submodule status</code> to inspect submodule conflicts</li>
                <li>• Use <code>git worktree list</code> to check worktree issues</li>
                <li>• Resolve by updating submodule pointers or removing conflicting worktrees</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">.gitattributes & Merge Drivers</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Custom merge drivers can automate conflict resolution for specific files</li>
                <li>• <code>.gitattributes</code> can specify merge strategies per file type</li>
                <li>• Example: <code>*.lock merge=ours</code></li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Conflict Resolution Tools</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Popular Tools</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• VS Code (built-in merge editor)</li>
                <li>• Meld</li>
                <li>• KDiff3</li>
                <li>• Beyond Compare</li>
                <li>• P4Merge</li>
                <li>• GitKraken</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Configuring Merge Tools</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div><p className="text-sm font-semibold text-gray-800">Set default merge tool:</p><code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global merge.tool meld</code></div>
                  <div><p className="text-sm font-semibold text-gray-800">Launch merge tool:</p><code className="text-xs bg-gray-100 p-2 rounded-sm block">git mergetool</code></div>
                  <div><p className="text-sm font-semibold text-gray-800">List available tools:</p><code className="text-xs bg-gray-100 p-2 rounded-sm block">git mergetool --tool-help</code></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Commit often to minimize conflicts</li>
                  <li>• Pull and merge frequently</li>
                  <li>• Communicate with your team</li>
                  <li>• Use merge tools for complex conflicts</li>
                  <li>• Document custom merge drivers</li>
                  <li>• Never commit unresolved conflicts</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
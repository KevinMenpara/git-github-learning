import { Zap, GitCommit, AlertTriangle, CheckCircle, FileText, Code } from 'lucide-react';

export default function Hooks() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Zap className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Hooks</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git hooks are scripts that run automatically at certain points in the Git workflow. They allow you to customize Git's behavior and enforce policies, run tests, or perform other automated tasks.
          </p>

          <div className="bg-linear-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Git Hooks?</h2>
            <p className="text-gray-700 mb-4">
              Git hooks are executable scripts that Git runs at specific points in the workflow. They can be used to validate commits, run tests, send notifications, or perform any custom action.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <FileText className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Hook Locations</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• <code>.git/hooks/</code> (local repository)</li>
                  <li>• <code>~/.git-templates/hooks/</code> (global templates)</li>
                  <li>• <code>git config core.hooksPath</code> (custom path)</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Code className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Script Types</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Shell scripts (bash, sh, etc.)</li>
                  <li>• Python scripts</li>
                  <li>• Node.js scripts</li>
                  <li>• Any executable file</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Client-Side Hooks</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Pre-commit Hook</h3>
              <p className="text-green-700 mb-3">Runs before a commit is created. Can be used to:</p>
              <ul className="text-green-700 space-y-2">
                <li>• Run linting and code formatting</li>
                <li>• Run unit tests</li>
                <li>• Check commit message format</li>
                <li>• Validate file types and sizes</li>
                <li>• Prevent commits with TODO/FIXME comments</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Prepare-commit-msg Hook</h3>
              <p className="text-blue-700 mb-3">Runs before the commit message editor. Can be used to:</p>
              <ul className="text-blue-700 space-y-2">
                <li>• Automatically add issue numbers</li>
                <li>• Prepend branch names</li>
                <li>• Add co-author information</li>
                <li>• Generate commit messages from templates</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Commit-msg Hook</h3>
              <p className="text-yellow-700 mb-3">Runs after the commit message is written. Can be used to:</p>
              <ul className="text-yellow-700 space-y-2">
                <li>• Validate commit message format</li>
                <li>• Check for required fields</li>
                <li>• Enforce conventional commits</li>
                <li>• Reject commits with invalid messages</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Post-commit Hook</h3>
              <p className="text-purple-700 mb-3">Runs after a commit is created. Can be used to:</p>
              <ul className="text-purple-700 space-y-2">
                <li>• Send notifications</li>
                <li>• Update external systems</li>
                <li>• Generate documentation</li>
                <li>• Trigger CI/CD pipelines</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Server-Side Hooks</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Pre-receive Hook</h3>
              <p className="text-red-700 mb-3">Runs on the server before any refs are updated. Can be used to:</p>
              <ul className="text-red-700 space-y-2">
                <li>• Enforce branch protection rules</li>
                <li>• Check file size limits</li>
                <li>• Validate commit signatures</li>
                <li>• Prevent force pushes</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Update Hook</h3>
              <p className="text-indigo-700 mb-3">Runs for each ref being updated. Can be used to:</p>
              <ul className="text-indigo-700 space-y-2">
                <li>• Validate specific branch policies</li>
                <li>• Check commit history</li>
                <li>• Enforce naming conventions</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Post-receive Hook</h3>
              <p className="text-pink-700 mb-3">Runs on the server after all refs are updated. Can be used to:</p>
              <ul className="text-pink-700 space-y-2">
                <li>• Trigger deployments</li>
                <li>• Send notifications</li>
                <li>• Update issue trackers</li>
                <li>• Generate reports</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Hook Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Custom Hook Paths</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git config core.hooksPath /path/to/hooks</code></li>
                <li>• <code>git config --global core.hooksPath ~/.git-hooks</code></li>
                <li>• <code>git config core.hooksPath .githooks</code> (relative to repo)</li>
              </ul>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Hook Chaining and Orchestration</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Use <code>husky</code> for Node.js projects</li>
                <li>• Use <code>pre-commit</code> framework for Python</li>
                <li>• Chain multiple scripts in a single hook</li>
                <li>• Use conditional execution based on file types</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Rare Hook Types</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <code>pre-applypatch</code> and <code>post-applypatch</code></li>
                <li>• <code>pre-rebase</code> and <code>post-rewrite</code></li>
                <li>• <code>pre-push</code> (client-side push validation)</li>
                <li>• <code>post-merge</code> (after merge commits)</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep hooks fast and lightweight</li>
                  <li>• Provide clear error messages</li>
                  <li>• Make hooks idempotent when possible</li>
                  <li>• Document hook requirements for your team</li>
                  <li>• Use version control for hook scripts</li>
                  <li>• Test hooks thoroughly before deployment</li>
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
                  <li>• Hooks can be bypassed with <code>--no-verify</code></li>
                  <li>• Server-side hooks require repository access</li>
                  <li>• Hooks can slow down Git operations</li>
                  <li>• Complex hooks can be difficult to debug</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
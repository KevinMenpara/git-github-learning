import { GitMerge, GitBranch, MessageSquare, CheckCircle, AlertTriangle, Users } from 'lucide-react';

export default function PullRequests() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitMerge className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Pull Requests</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Pull Requests (PRs) are the heart of collaborative development on GitHub. They enable code review, discussion, and controlled integration of changes into the main codebase.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Pull Requests?</h2>
            <p className="text-gray-700 mb-4">
              A Pull Request is a way to propose changes to a repository. It allows you to tell others about changes you've pushed to a branch, request reviews, and discuss potential modifications before merging.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Code review and discussion</li>
                  <li>• Automated testing and checks</li>
                  <li>• Branch comparison and diff viewing</li>
                  <li>• Integration with CI/CD pipelines</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Users className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Collaboration</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Request specific reviewers</li>
                  <li>• Comment on specific lines</li>
                  <li>• Suggest changes</li>
                  <li>• Track discussion history</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Creating Pull Requests</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Basic PR Creation</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Push your branch: <code>git push origin feature-branch</code></li>
                <li>• Click "Compare & pull request" on GitHub</li>
                <li>• Write a clear title and description</li>
                <li>• Add relevant labels and assignees</li>
                <li>• Request reviewers</li>
                <li>• Click "Create pull request"</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">PR Templates</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Create <code>.github/pull_request_template.md</code></li>
                <li>• Include sections for description, testing, checklist</li>
                <li>• Add issue linking: <code>Fixes #123</code> or <code>Closes #456</code></li>
                <li>• Use checkboxes for tasks: <code>- [ ] Test the feature</code></li>
                <li>• Include screenshots for UI changes</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Draft Pull Requests</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Use "Create draft pull request" for work in progress</li>
                <li>• Draft PRs can't be merged accidentally</li>
                <li>• Good for early feedback and collaboration</li>
                <li>• Convert to ready for review when complete</li>
                <li>• Use <code>[WIP]</code> prefix in title for clarity</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Review Process</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Code Review Best Practices</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Review for functionality, not just style</li>
                <li>• Check for security vulnerabilities</li>
                <li>• Verify test coverage</li>
                <li>• Look for performance implications</li>
                <li>• Ensure documentation is updated</li>
                <li>• Be constructive and specific in feedback</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Review Features</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Line-by-line comments</li>
                <li>• Suggested changes (can be applied directly)</li>
                <li>• Review summaries</li>
                <li>• Request changes or approve</li>
                <li>• Comment on specific commits</li>
                <li>• Use review templates</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Review States</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <strong>Comment:</strong> General feedback without explicit approval</li>
                <li>• <strong>Approve:</strong> Changes look good, ready to merge</li>
                <li>• <strong>Request changes:</strong> Changes needed before approval</li>
                <li>• <strong>Dismiss review:</strong> Admin can dismiss outdated reviews</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced PR Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Branch Protection</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Require pull request reviews before merging</li>
                <li>• Require status checks to pass</li>
                <li>• Require branches to be up to date</li>
                <li>• Restrict who can push to protected branches</li>
                <li>• Require linear history</li>
                <li>• Require signed commits</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Automated Checks</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• CI/CD pipeline integration</li>
                <li>• Automated testing</li>
                <li>• Code quality checks (linting, formatting)</li>
                <li>• Security scanning</li>
                <li>• Dependency vulnerability checks</li>
                <li>• Performance testing</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Merge Options</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <strong>Create a merge commit:</strong> Preserves branch history</li>
                <li>• <strong>Squash and merge:</strong> Combines all commits into one</li>
                <li>• <strong>Rebase and merge:</strong> Creates linear history</li>
                <li>• <strong>Fast-forward merge:</strong> Only when possible</li>
                <li>• Configure default merge method per repository</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Cross-Repository PRs</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Fork a repository to your account</li>
                <li>• Create PR from your fork to the original repo</li>
                <li>• Use <code>git remote add upstream &lt;original-repo&gt;</code></li>
                <li>• Keep your fork in sync: <code>git fetch upstream</code></li>
                <li>• Update PRs when upstream changes</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">PR from Command Line</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <code>gh pr create</code> (GitHub CLI)</li>
                <li>• <code>gh pr create --title "Add feature" --body "Description"</code></li>
                <li>• <code>gh pr create --draft</code> (create draft PR)</li>
                <li>• <code>gh pr view</code> (view PR details)</li>
                <li>• <code>gh pr merge</code> (merge PR)</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">PR Automation</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Auto-assign reviewers based on file changes</li>
                <li>• Auto-label PRs based on branch name or content</li>
                <li>• Auto-request reviews from CODEOWNERS</li>
                <li>• Auto-merge when all checks pass</li>
                <li>• Auto-delete branches after merge</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep PRs small and focused</li>
                  <li>• Write clear titles and descriptions</li>
                  <li>• Respond to review feedback promptly</li>
                  <li>• Use descriptive commit messages</li>
                  <li>• Test changes before requesting review</li>
                  <li>• Update documentation when needed</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Common Pitfalls</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Creating PRs that are too large</li>
                  <li>• Not responding to review feedback</li>
                  <li>• Merging without proper review</li>
                  <li>• Ignoring failing CI checks</li>
                  <li>• Not updating documentation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
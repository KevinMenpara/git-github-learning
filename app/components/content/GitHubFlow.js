import { GitBranch, GitMerge, GitCommit, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

export default function GitHubFlow() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitBranch className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Flow</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Flow is a lightweight, branch-based workflow that supports teams and projects that deploy regularly. It's designed to be simple, flexible, and fast, making it ideal for continuous deployment.
          </p>

          <div className="bg-linear-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">GitHub Flow Principles</h2>
            <p className="text-gray-700 mb-4">
              GitHub Flow is based on six simple steps that ensure code is always deployable and changes are reviewed before being merged into the main branch.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitCommit className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Core Principles</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Main branch is always deployable</li>
                  <li>• Create descriptive branch names</li>
                  <li>• Commit to branches regularly</li>
                  <li>• Open pull requests early</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitMerge className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Workflow Steps</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Branch from main</li>
                  <li>• Make changes and commit</li>
                  <li>• Push and create PR</li>
                  <li>• Review and discuss</li>
                  <li>• Deploy and test</li>
                  <li>• Merge to main</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Step-by-Step Workflow</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">1. Branch from Main</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git checkout main</code> (ensure you're on main)</li>
                <li>• <code>git pull origin main</code> (get latest changes)</li>
                <li>• <code>git checkout -b feature/user-authentication</code> (create feature branch)</li>
                <li>• Use descriptive branch names: <code>feature/</code>, <code>bugfix/</code>, <code>hotfix/</code></li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">2. Make Changes and Commit</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Make your changes in the feature branch</li>
                <li>• <code>git add .</code> (stage changes)</li>
                <li>• <code>git commit -m "Add user authentication feature"</code> (commit with clear message)</li>
                <li>• Commit frequently with meaningful messages</li>
                <li>• Keep commits focused and atomic</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">3. Push and Create Pull Request</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git push origin feature/user-authentication</code> (push to remote)</li>
                <li>• Create pull request on GitHub</li>
                <li>• Write clear PR description with context</li>
                <li>• Link related issues: <code>Fixes #123</code> or <code>Closes #456</code></li>
                <li>• Request reviews from team members</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">4. Review and Discuss</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Team members review the code</li>
                <li>• Address feedback and suggestions</li>
                <li>• Make additional commits if needed</li>
                <li>• <code>git push origin feature/user-authentication</code> (push updates)</li>
                <li>• PR automatically updates with new commits</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">5. Deploy and Test</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Deploy the branch to staging environment</li>
                <li>• Run automated tests</li>
                <li>• Perform manual testing</li>
                <li>• Verify the feature works as expected</li>
                <li>• Check for any deployment issues</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">6. Merge to Main</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Once approved and tested, merge to main</li>
                <li>• Use "Squash and merge" for clean history</li>
                <li>• Or use "Rebase and merge" for linear history</li>
                <li>• Delete the feature branch after merge</li>
                <li>• Deploy to production immediately</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced GitHub Flow Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Branch Protection Rules</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Require pull request reviews before merging</li>
                <li>• Require status checks to pass before merging</li>
                <li>• Require branches to be up to date before merging</li>
                <li>• Restrict pushes to matching branches</li>
                <li>• Require linear history</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Automated Workflows</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Set up GitHub Actions for CI/CD</li>
                <li>• Automate testing on pull requests</li>
                <li>• Automate deployment to staging</li>
                <li>• Use branch-specific environments</li>
                <li>• Implement automated security scanning</li>
              </ul>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Collaboration Features</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Use draft pull requests for work in progress</li>
                <li>• Request specific reviewers</li>
                <li>• Use PR templates for consistency</li>
                <li>• Enable suggested changes in reviews</li>
                <li>• Use PR labels for categorization</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep branches short-lived (hours to days)</li>
                  <li>• Deploy early and often</li>
                  <li>• Write clear commit messages and PR descriptions</li>
                  <li>• Use descriptive branch names</li>
                  <li>• Review code thoroughly before merging</li>
                  <li>• Automate testing and deployment</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">When to Use GitHub Flow</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Teams that deploy frequently (multiple times per day)</li>
                  <li>• Projects with continuous deployment</li>
                  <li>• Small to medium-sized teams</li>
                  <li>• Projects that don't require complex release management</li>
                  <li>• Teams that want a simple, fast workflow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
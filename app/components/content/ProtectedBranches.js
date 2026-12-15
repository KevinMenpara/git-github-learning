import { Shield, GitBranch, Lock, AlertTriangle, CheckCircle, Settings } from 'lucide-react';

export default function ProtectedBranches() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Shield className="w-8 h-8 text-red-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Protected Branches</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Protected branches are a security feature that prevents direct pushes to important branches like main, ensuring that all changes go through pull requests and code reviews before being merged.
          </p>

          <div className="bg-linear-to-r from-red-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Protected Branches?</h2>
            <p className="text-gray-700 mb-4">
              Protected branches enforce rules and restrictions on how changes can be made to important branches. They help maintain code quality, ensure proper review processes, and prevent accidental changes to production code.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Lock className="w-6 h-6 text-red-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Protection Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Require pull request reviews</li>
                  <li>• Require status checks to pass</li>
                  <li>• Require branches to be up to date</li>
                  <li>• Restrict pushes to matching branches</li>
                  <li>• Require signed commits</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Protected Branches</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• main/master (production code)</li>
                  <li>• develop (integration branch)</li>
                  <li>• release/* (release branches)</li>
                  <li>• hotfix/* (emergency fixes)</li>
                  <li>• staging (pre-production)</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Setting Up Branch Protection</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Basic Protection Setup</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Go to repository Settings → Branches</li>
                <li>• Click "Add rule" or "Add branch protection rule"</li>
                <li>• Enter branch name pattern (e.g., main, develop, release/*)</li>
                <li>• Configure protection rules</li>
                <li>• Click "Create" or "Save changes"</li>
                <li>• Test the protection by attempting a direct push</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Branch Name Patterns</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>main</code> - Exact branch name</li>
                <li>• <code>develop</code> - Exact branch name</li>
                <li>• <code>release/*</code> - All release branches</li>
                <li>• <code>hotfix/*</code> - All hotfix branches</li>
                <li>• <code>feature/*</code> - All feature branches</li>
                <li>• <code>**</code> - All branches (use carefully)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Protection Rules</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Pull Request Reviews</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <strong>Require a pull request before merging:</strong> Enables PR requirement</li>
                <li>• <strong>Require approvals:</strong> Number of required approvals (1-6)</li>
                <li>• <strong>Dismiss stale PR approvals when new commits are pushed:</strong> Reset approvals on new commits</li>
                <li>• <strong>Require review from code owners:</strong> Enforce CODEOWNERS file</li>
                <li>• <strong>Restrict pushes that create files:</strong> Prevent file creation without review</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Status Checks</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <strong>Require status checks to pass before merging:</strong> Enable status checks</li>
                <li>• <strong>Require branches to be up to date before merging:</strong> Ensure latest changes</li>
                <li>• <strong>Status checks that are required:</strong> Select specific checks</li>
                <li>• <strong>Require status checks to pass before merging:</strong> Block merging if checks fail</li>
                <li>• <strong>Do not allow bypassing the above settings:</strong> Prevent admin bypass</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Restrictions</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <strong>Restrict pushes that create files:</strong> Prevent file creation</li>
                <li>• <strong>Restrict pushes that delete files:</strong> Prevent file deletion</li>
                <li>• <strong>Restrict pushes that modify files:</strong> Prevent file modifications</li>
                <li>• <strong>Allow force pushes:</strong> Allow force pushes (dangerous)</li>
                <li>• <strong>Allow deletions:</strong> Allow branch deletion</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Protection Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Signed Commits</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>Require signed commits:</strong> Enforce GPG signature verification</li>
                <li>• <strong>Require linear history:</strong> Prevent merge commits</li>
                <li>• <strong>Require deployments to succeed before merging:</strong> Environment protection</li>
                <li>• <strong>Require conversation resolution before merging:</strong> Resolve all comments</li>
                <li>• <strong>Require lock file changes to be reviewed by someone from the security team:</strong> Security review</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Environment Protection</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <strong>Required reviewers:</strong> Specific users or teams</li>
                <li>• <strong>Wait timer:</strong> Delay before deployment (minutes)</li>
                <li>• <strong>Deployment branches:</strong> Restrict to specific branches</li>
                <li>• <strong>Environment secrets:</strong> Secure environment variables</li>
                <li>• <strong>Environment URL:</strong> Set deployment URL</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">CODEOWNERS Integration</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Create <code>.github/CODEOWNERS</code> file</li>
                <li>• Define ownership patterns: <code>*.js @frontend-team</code></li>
                <li>• Require review from code owners</li>
                <li>• Automatically request reviews from owners</li>
                <li>• Override with admin permissions if needed</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Temporary Protection Override</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <strong>Allow specified actors to bypass required pull requests:</strong> Admin override</li>
                <li>• <strong>Allow specified actors to bypass required status checks:</strong> Status check bypass</li>
                <li>• <strong>Allow specified actors to bypass required reviews:</strong> Review bypass</li>
                <li>• <strong>Allow specified actors to bypass required signed commits:</strong> Signature bypass</li>
                <li>• <strong>Allow specified actors to bypass required linear history:</strong> History bypass</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Branch Protection via API</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Use GitHub API to manage protection rules</li>
                <li>• <code>{'PUT /repos/{owner}/{repo}/branches/{branch}/protection'}</code></li>
                <li>• Configure protection rules programmatically</li>
                <li>• Automate protection setup for new repositories</li>
                <li>• Bulk update protection rules across repositories</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Custom Status Checks</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Set up custom CI/CD pipelines</li>
                <li>• Configure required status checks</li>
                <li>• Integrate with external tools</li>
                <li>• Set up security scanning checks</li>
                <li>• Configure performance testing checks</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Troubleshooting Protected Branches</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Common Issues</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• <strong>Push rejected:</strong> Branch is protected, use pull request</li>
                <li>• <strong>Status checks failing:</strong> Fix failing tests or checks</li>
                <li>• <strong>Review requirements not met:</strong> Get required approvals</li>
                <li>• <strong>Branch out of date:</strong> Update branch with latest changes</li>
                <li>• <strong>Signed commits required:</strong> Sign commits with GPG key</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Emergency Override</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Use admin permissions to bypass protection</li>
                <li>• Temporarily disable protection rules</li>
                <li>• Use force push with admin privileges</li>
                <li>• Create emergency hotfix branch</li>
                <li>• Document the emergency and reason for override</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Protect main and production branches</li>
                  <li>• Require at least one review for all changes</li>
                  <li>• Enable status checks for quality assurance</li>
                  <li>• Use CODEOWNERS for specialized code areas</li>
                  <li>• Require signed commits for security</li>
                  <li>• Document protection rules and exceptions</li>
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
                  <li>• Over-protecting branches and blocking legitimate work</li>
                  <li>• Not having admin override procedures</li>
                  <li>• Requiring too many approvals</li>
                  <li>• Not testing protection rules before applying</li>
                  <li>• Forgetting to protect new branches</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
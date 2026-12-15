import { Terminal, GitBranch, Settings, AlertTriangle, CheckCircle, Download } from 'lucide-react';

export default function GitHubCLI() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Terminal className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub CLI</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub CLI (gh) is a command-line tool that brings GitHub to your terminal. It allows you to work with GitHub repositories, issues, pull requests, and more directly from the command line.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is GitHub CLI?</h2>
            <p className="text-gray-700 mb-4">
              GitHub CLI is an open-source tool that provides a seamless way to work with GitHub from your terminal. It supports all major GitHub features and integrates well with existing Git workflows.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Terminal className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Repository management</li>
                  <li>• Issue and PR operations</li>
                  <li>• Code review workflows</li>
                  <li>• Release management</li>
                  <li>• GitHub Actions integration</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Download className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Installation</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• macOS: <code>brew install gh</code></li>
                  <li>• Windows: <code>winget install GitHub.cli</code></li>
                  <li>• Linux: <code>sudo apt install gh</code></li>
                  <li>• Manual: Download from GitHub releases</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Getting Started</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Authentication</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>gh auth login</code> - Start authentication process</li>
                <li>• Choose authentication method (HTTPS or SSH)</li>
                <li>• Select preferred protocol (Git or GitHub CLI)</li>
                <li>• Authenticate with GitHub in browser</li>
                <li>• <code>gh auth status</code> - Check authentication status</li>
                <li>• <code>gh auth logout</code> - Sign out</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Basic Commands</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>gh --version</code> - Check CLI version</li>
                <li>• <code>gh help</code> - Show help information</li>
                <li>• <code>gh config set editor vim</code> - Set default editor</li>
                <li>• <code>gh config list</code> - List all configuration</li>
                <li>• <code>gh config get git_protocol</code> - Get specific config</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Repository Management</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Repository Operations</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>gh repo create my-project</code> - Create new repository</li>
                <li>• <code>gh repo clone username/repo</code> - Clone repository</li>
                <li>• <code>gh repo view</code> - View repository details</li>
                <li>• <code>gh repo fork username/repo</code> - Fork repository</li>
                <li>• <code>gh repo sync</code> - Sync forked repository</li>
                <li>• <code>gh repo delete username/repo</code> - Delete repository</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Advanced Repository Commands</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>gh repo edit --description "New description"</code> - Edit repo settings</li>
                <li>• <code>gh repo set-default username/repo</code> - Set default repository</li>
                <li>• <code>gh repo list --limit 10</code> - List repositories with limit</li>
                <li>• <code>gh repo list --fork</code> - List only forked repositories</li>
                <li>• <code>gh repo list --source</code> - List only source repositories</li>
                <li>• <code>gh repo list --json name,description,url</code> - JSON output format</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Issues and Pull Requests</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Issue Management</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>gh issue create</code> - Create new issue interactively</li>
                <li>• <code>gh issue create --title "Bug report" --body "Description"</code> - Create with details</li>
                <li>• <code>gh issue list</code> - List issues</li>
                <li>• <code>gh issue view 123</code> - View specific issue</li>
                <li>• <code>gh issue close 123</code> - Close issue</li>
                <li>• <code>gh issue reopen 123</code> - Reopen issue</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Pull Request Operations</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>gh pr create</code> - Create pull request interactively</li>
                <li>• <code>gh pr create --title "Add feature" --body "Description"</code> - Create with details</li>
                <li>• <code>gh pr list</code> - List pull requests</li>
                <li>• <code>gh pr view 456</code> - View specific PR</li>
                <li>• <code>gh pr checkout 456</code> - Checkout PR branch</li>
                <li>• <code>gh pr merge 456</code> - Merge pull request</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Advanced PR Features</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>gh pr create --draft</code> - Create draft PR</li>
                <li>• <code>gh pr create --base main --head feature-branch</code> - Specify branches</li>
                <li>• <code>gh pr review 456 --approve</code> - Approve PR</li>
                <li>• <code>gh pr review 456 --request-changes</code> - Request changes</li>
                <li>• <code>gh pr review 456 --comment</code> - Add review comment</li>
                <li>• <code>gh pr checks 456</code> - View PR checks</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Code Review and Collaboration</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Review Commands</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>gh pr review 456 --approve --body "LGTM!"</code> - Approve with comment</li>
                <li>• <code>gh pr review 456 --request-changes --body "Please fix..."</code> - Request changes</li>
                <li>• <code>gh pr review 456 --comment --body "Minor suggestion"</code> - Add comment</li>
                <li>• <code>gh pr review 456 --body-file review.md</code> - Review from file</li>
                <li>• <code>gh pr diff 456</code> - View PR diff</li>
                <li>• <code>gh pr checks 456</code> - View status checks</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Collaboration Features</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>gh pr create --assignee username</code> - Assign PR to user</li>
                <li>• <code>gh pr create --reviewer username1,username2</code> - Request reviewers</li>
                <li>• <code>gh pr create --label "bug,help wanted"</code> - Add labels</li>
                <li>• <code>gh pr create --milestone "v1.0"</code> - Add to milestone</li>
                <li>• <code>gh pr create --project "Project Board"</code> - Add to project</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">GitHub Actions Integration</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <code>gh run list</code> - List workflow runs</li>
                <li>• <code>gh run view 123</code> - View specific run</li>
                <li>• <code>gh run watch 123</code> - Watch run in real-time</li>
                <li>• <code>gh run rerun 123</code> - Rerun failed workflow</li>
                <li>• <code>gh run download 123</code> - Download run artifacts</li>
                <li>• <code>gh workflow list</code> - List workflows</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Release Management</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <code>gh release create v1.0.0</code> - Create release</li>
                <li>• <code>gh release create v1.0.0 --notes "Release notes"</code> - With notes</li>
                <li>• <code>gh release create v1.0.0 --notes-file CHANGELOG.md</code> - Notes from file</li>
                <li>• <code>gh release upload v1.0.0 file.zip</code> - Upload assets</li>
                <li>• <code>gh release list</code> - List releases</li>
                <li>• <code>gh release view v1.0.0</code> - View specific release</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Advanced Scripting</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• <code>gh api repos/owner/repo/issues</code> - Direct API access</li>
                <li>• <code>gh api graphql -f query='query...'</code> - GraphQL queries</li>
                <li>• <code>gh pr list --json number,title,author</code> - JSON output for scripting</li>
                <li>• <code>gh issue list --assignee @me</code> - Issues assigned to you</li>
                <li>• <code>gh pr list --author @me</code> - Your pull requests</li>
                <li>• <code>gh repo list --json name,description --jq '.[] | .name'</code> - jq processing</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use interactive mode for complex operations</li>
                  <li>• Combine with shell scripting for automation</li>
                  <li>• Use JSON output for programmatic access</li>
                  <li>• Set up aliases for common commands</li>
                  <li>• Use environment variables for configuration</li>
                  <li>• Keep CLI updated for latest features</li>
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
                  <li>• Not authenticating properly</li>
                  <li>• Forgetting to set default repository</li>
                  <li>• Not using interactive mode for complex operations</li>
                  <li>• Ignoring command help and documentation</li>
                  <li>• Not using JSON output for scripting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
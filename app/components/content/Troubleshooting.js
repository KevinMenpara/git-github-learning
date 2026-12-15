import { Wrench, AlertTriangle, RotateCcw, Search, CheckCircle, Bug } from 'lucide-react';

export default function Troubleshooting() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Wrench className="w-8 h-8 text-orange-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Troubleshooting & Recovery</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Troubleshooting Git and GitHub issues is an essential skill. This guide covers common problems, recovery techniques, and advanced debugging scenarios to help you resolve issues quickly and safely.
          </p>

          <div className="bg-linear-to-r from-orange-50 to-red-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Git Troubleshooting?</h2>
            <p className="text-gray-700 mb-4">
              Git troubleshooting involves diagnosing and resolving issues with repositories, commits, branches, merges, and other Git operations. It requires understanding Git's internal structure and recovery mechanisms.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Bug className="w-6 h-6 text-orange-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Issues</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Merge conflicts</li>
                  <li>• Lost commits</li>
                  <li>• Corrupted repositories</li>
                  <li>• Authentication problems</li>
                  <li>• Performance issues</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <RotateCcw className="w-6 h-6 text-red-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Recovery Tools</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Git reflog</li>
                  <li>• Git fsck</li>
                  <li>• Git bisect</li>
                  <li>• Git blame</li>
                  <li>• Git log analysis</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Git Issues</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Merge Conflicts</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git status</code> - Check conflicted files</li>
                <li>• <code>git diff</code> - View conflict markers</li>
                <li>• Edit files to resolve conflicts manually</li>
                <li>• <code>git add .</code> - Stage resolved files</li>
                <li>• <code>git commit</code> - Complete the merge</li>
                <li>• <code>git merge --abort</code> - Cancel merge</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Lost Commits</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git reflog</code> - Find lost commits</li>
                <li>• <code>git log --oneline --graph</code> - Visualize history</li>
                <li>• <code>git reset --hard HEAD~1</code> - Undo last commit</li>
                <li>• <code>git reset --soft HEAD~1</code> - Undo commit, keep changes</li>
                <li>• <code>git cherry-pick COMMIT_HASH</code> - Recover specific commit</li>
                <li>• <code>git revert COMMIT_HASH</code> - Create undo commit</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Authentication Issues</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git config --list</code> - Check Git configuration</li>
                <li>• <code>ssh -T git@github.com</code> - Test SSH connection</li>
                <li>• <code>git remote -v</code> - Verify remote URLs</li>
                <li>• Regenerate SSH keys if needed</li>
                <li>• Check Personal Access Token expiration</li>
                <li>• Verify GitHub account permissions</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recovery Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Using Git Reflog</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git reflog</code> - Show all reference changes</li>
                <li>• <code>git reflog show HEAD</code> - Show HEAD history</li>
                <li>• <code>git reflog show branch-name</code> - Show branch history</li>
                <li>• <code>{'git reset --hard HEAD@{n}'}</code> - Reset to specific reflog entry</li>
                <li>• <code>{'git checkout -b recovery-branch HEAD@{n}'}</code> - Create recovery branch</li>
                <li>• <code>git reflog expire --expire=now --all</code> - Clean old reflog entries</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Repository Recovery</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git fsck --full</code> - Check repository integrity</li>
                <li>• <code>git fsck --lost-found</code> - Find dangling objects</li>
                <li>• <code>git gc --prune=now</code> - Clean up repository</li>
                <li>• <code>git repack -a -d</code> - Repack objects</li>
                <li>• <code>git verify-pack -v .git/objects/pack/*.idx</code> - Verify packs</li>
                <li>• Clone fresh repository if severely corrupted</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Branch Recovery</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git branch -a</code> - List all branches</li>
                <li>• <code>git branch -r</code> - List remote branches</li>
                <li>• <code>git checkout -b new-branch origin/branch-name</code> - Recreate branch</li>
                <li>• <code>git push origin --delete branch-name</code> - Delete remote branch</li>
                <li>• <code>git remote prune origin</code> - Clean stale remote references</li>
                <li>• <code>git fetch --all --prune</code> - Update all remotes</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Debugging</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Git Bisect</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <code>git bisect start</code> - Start bisect session</li>
                <li>• <code>git bisect bad COMMIT_HASH</code> - Mark bad commit</li>
                <li>• <code>git bisect good COMMIT_HASH</code> - Mark good commit</li>
                <li>• <code>git bisect run test-script</code> - Automated bisect</li>
                <li>• <code>git bisect reset</code> - End bisect session</li>
                <li>• <code>git bisect log</code> - Show bisect history</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Performance Issues</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <code>git gc --aggressive</code> - Aggressive garbage collection</li>
                <li>• <code>git repack -a -d --depth=250 --window=250</code> - Optimize packs</li>
                <li>• <code>git config --global core.compression 9</code> - Maximum compression</li>
                <li>• <code>git config --global pack.windowMemory "100m"</code> - Memory limit</li>
                <li>• <code>git config --global pack.packSizeLimit "100m"</code> - Pack size limit</li>
                <li>• <code>git config --global pack.threads 1</code> - Single-threaded packing</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Debugging Tools</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• <code>git blame filename</code> - Show line-by-line history</li>
                <li>• <code>git log -p filename</code> - Show file history with diffs</li>
                <li>• <code>git show COMMIT_HASH</code> - Show commit details</li>
                <li>• <code>git diff-tree --no-commit-id --name-only -r COMMIT_HASH</code> - List changed files</li>
                <li>• <code>git log --oneline --graph --decorate</code> - Visual history</li>
                <li>• <code>git log --grep="search-term"</code> - Search commit messages</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">GitHub-Specific Issues</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Pull Request Problems</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• <strong>Merge conflicts:</strong> Resolve locally and push</li>
                <li>• <strong>Status checks failing:</strong> Fix failing tests</li>
                <li>• <strong>Review requirements:</strong> Get required approvals</li>
                <li>• <strong>Branch protection:</strong> Follow repository rules</li>
                <li>• <strong>Outdated branch:</strong> Update with latest changes</li>
                <li>• <strong>Permission issues:</strong> Check repository access</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">GitHub Actions Issues</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <strong>Workflow failures:</strong> Check logs and fix errors</li>
                <li>• <strong>Secret access:</strong> Verify secret permissions</li>
                <li>• <strong>Environment issues:</strong> Check environment configuration</li>
                <li>• <strong>Runner problems:</strong> Use different runner or self-hosted</li>
                <li>• <strong>Timeout issues:</strong> Optimize workflow performance</li>
                <li>• <strong>Permission errors:</strong> Check workflow permissions</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Repository Issues</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• <strong>Large files:</strong> Use Git LFS or remove from history</li>
                <li>• <strong>Repository size:</strong> Clean up and optimize</li>
                <li>• <strong>Access problems:</strong> Check user permissions</li>
                <li>• <strong>Webhook failures:</strong> Verify webhook configuration</li>
                <li>• <strong>API rate limits:</strong> Implement rate limiting</li>
                <li>• <strong>Sync issues:</strong> Force push or reset if needed</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Severe Repository Corruption</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git fsck --full --strict</code> - Comprehensive integrity check</li>
                <li>• <code>git gc --prune=now --aggressive</code> - Aggressive cleanup</li>
                <li>• <code>git repack -a -d --depth=250</code> - Deep repack</li>
                <li>• Clone fresh repository and cherry-pick commits</li>
                <li>• Use backup if available</li>
                <li>• Contact GitHub support for severe cases</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Large Repository Optimization</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git filter-branch</code> - Remove large files from history</li>
                <li>• <code>git filter-repo</code> - Modern alternative to filter-branch</li>
                <li>• <code>git submodule</code> - Extract large components</li>
                <li>• <code>git sparse-checkout</code> - Checkout only needed files</li>
                <li>• <code>git shallow clone</code> - Clone with limited history</li>
                <li>• <code>git bundle</code> - Create repository bundles</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Cross-Platform Issues</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git config --global core.autocrlf true</code> - Windows line endings</li>
                <li>• <code>git config --global core.autocrlf input</code> - Unix line endings</li>
                <li>• <code>git config --global core.safecrlf warn</code> - Warn about line ending issues</li>
                <li>• <code>.gitattributes</code> - Define file-specific line ending rules</li>
                <li>• <code>git config --global core.fileMode false</code> - Ignore file mode changes</li>
                <li>• <code>git config --global core.ignorecase false</code> - Case-sensitive filenames</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Prevention and Best Practices</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Prevention Strategies</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Regular backups of important repositories</li>
                <li>• Use descriptive commit messages</li>
                <li>• Test changes before pushing</li>
                <li>• Keep repositories clean and organized</li>
                <li>• Use branches for experimental work</li>
                <li>• Regular repository maintenance</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Monitoring and Alerts</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Monitor repository size and growth</li>
                <li>• Set up alerts for failed workflows</li>
                <li>• Track authentication failures</li>
                <li>• Monitor for suspicious activity</li>
                <li>• Regular security audits</li>
                <li>• Performance monitoring</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Troubleshooting Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Always backup before making destructive changes</li>
                  <li>• Understand the problem before attempting fixes</li>
                  <li>• Use Git's built-in tools and commands</li>
                  <li>• Document the steps taken to resolve issues</li>
                  <li>• Test solutions in a safe environment first</li>
                  <li>• Keep Git and tools updated</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Common Mistakes</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Using force push without understanding consequences</li>
                  <li>• Not backing up before major operations</li>
                  <li>• Ignoring error messages and warnings</li>
                  <li>• Making changes without understanding Git's behavior</li>
                  <li>• Not testing recovery procedures</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
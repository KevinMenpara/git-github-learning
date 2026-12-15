import { History, GitBranch, Eye, Search, Calendar, User, FileText } from 'lucide-react';

export default function GitHistory() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <History className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Viewing History</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git's history is a powerful tool for understanding how your project evolved. Learning to navigate and 
            analyze commit history helps you track changes, understand decisions, and debug issues.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Understanding Git History</h2>
            <p className="text-gray-700 mb-4">
              Git history is a directed acyclic graph (DAG) of commits. Each commit points to its parent(s), 
              creating a complete timeline of your project's development.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-sm text-center">
                <GitBranch className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Linear History</h4>
                <p className="text-gray-600 text-sm">Simple chain of commits</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <GitBranch className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Branching History</h4>
                <p className="text-gray-600 text-sm">Multiple development lines</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <GitBranch className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Merged History</h4>
                <p className="text-gray-600 text-sm">Combined development lines</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic History Commands</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">git log - The Foundation</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Basic log:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">One-line format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --oneline</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show last N commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -n 5</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show with stats:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --stat</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show with patches:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -p</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Graphical History</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Basic graph:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --graph</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Graph with oneline:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --graph --oneline</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Graph with all branches:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --graph --oneline --all</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Pretty format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">
                      {"git log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset'"}
                    </code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Detailed Commit Information</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show specific commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit with stats:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show --stat commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit name only:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show --name-only commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit summary:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show --summary commit-hash</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Filtering and Searching History</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Filtering by Author</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By exact name:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --author="John Doe"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By email:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --author="john@example.com"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By pattern:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --author="John"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Multiple authors:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --author="John\|Jane"</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Filtering by Date</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Since specific date:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --since="2023-01-01"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Until specific date:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --until="2023-12-31"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Date range:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --since="2023-01-01" --until="2023-12-31"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Relative dates:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --since="2 weeks ago"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">After specific commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log commit-hash..</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Filtering by Content</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Search commit messages:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --grep="bug fix"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Case insensitive search:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -i --grep="bug fix"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Search in commit body:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --grep="bug fix" --all-match</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Search in changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -S "function_name"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Search with regex:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --grep="^feat:"</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Filtering by Files</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-red-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Specific file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -- filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Multiple files:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -- file1.txt file2.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">File pattern:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -- "*.js"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Directory:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -- src/</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced History Features</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Pretty Formats</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Short format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --pretty=short</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Full format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --pretty=full</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Custom format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --pretty=format:"%h - %an, %ar : %s"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">JSON format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">
                      git log --pretty=format:'{"hash"}:{"%H"},{"author"}:{"%an"},{"date"}:{"%ad"},{"message"}:{"%s"}'
                    </code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">History Analysis</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show file history:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --follow filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show blame:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git blame filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show reflog:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git reflog</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show branch history:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --graph --oneline branch-name</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">History Comparison</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare two commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log commit1..commit2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show differences:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1 commit2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show merge commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --merges</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show non-merge commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --no-merges</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Useful History Aliases</h2>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Common Aliases for History</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Basic Aliases</h4>
                <div className="space-y-1 text-sm">
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">
                    git config --global alias.lg "log --oneline --graph --all"
                  </code>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">
                    git config --global alias.hist "log --pretty=format:'%C(yellow)%h%Creset %C(blue)%ad%Creset %C(green)%an%Creset %s' --date=short"
                  </code>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">
                    git config --global alias.tree "log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)&lt;%an&gt;%Creset' --abbrev-commit"
                  </code>
                <div className="space-y-1 text-sm">
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git lg</code>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git hist</code>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git tree</code>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">History Best Practices</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">For Developers</h3>
              <ul className="text-yellow-700 space-y-2 text-sm">
                <li>• Use descriptive commit messages</li>
                <li>• Keep commits atomic and focused</li>
                <li>• Use conventional commit format</li>
                <li>• Review history before pushing</li>
                <li>• Use aliases for common commands</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">For Teams</h3>
              <ul className="text-blue-700 space-y-2 text-sm">
                <li>• Establish commit message conventions</li>
                <li>• Use meaningful branch names</li>
                <li>• Document complex history</li>
                <li>• Regular history cleanup</li>
                <li>• Share useful aliases</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <Eye className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Pro Tips for History Navigation</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use <code>git log --oneline</code> for quick overview</li>
                  <li>• Use <code>git log --graph</code> to understand branching</li>
                  <li>• Use <code>git show</code> to examine specific commits</li>
                  <li>• Use <code>git blame</code> to understand who changed what</li>
                  <li>• Use <code>git reflog</code> to recover lost commits</li>
                  <li>• Create custom aliases for your workflow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
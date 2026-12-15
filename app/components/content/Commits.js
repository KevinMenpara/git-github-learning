import { MessageCircle, GitCommit, Calendar, User, Hash, Edit, Eye, CheckCircle } from 'lucide-react';

export default function Commits() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitCommit className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Commits & Commit Messages</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Commits are the heart of Git. They represent snapshots of your project at specific points in time. 
            Writing good commit messages is crucial for maintaining a clear project history.
          </p>

          <div className="bg-linear-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is a Commit?</h2>
            <p className="text-gray-700 mb-4">
              A commit is a snapshot of your repository at a specific point in time. Each commit has a unique identifier 
              (SHA-1 hash), contains metadata (author, date, message), and points to the previous commit.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-sm text-center">
                <Hash className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Unique ID</h4>
                <p className="text-gray-600 text-sm">SHA-1 hash</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <MessageCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Message</h4>
                <p className="text-gray-600 text-sm">Description of changes</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <User className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Metadata</h4>
                <p className="text-gray-600 text-sm">Author, date, parent</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Creating Commits</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Basic Commit Commands</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Commit staged changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Commit with message:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit -m "Add user authentication feature"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Stage and commit in one:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit -am "Fix login bug"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Commit with editor:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Advanced Commit Options</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Amend last commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit --amend</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Empty commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit --allow-empty -m "Trigger deployment"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Sign commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit -S -m "Signed commit message"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Commit with specific date:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git commit --date="2023-01-15T10:30:00" -m "Backdated commit"</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Commit Message Best Practices</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Conventional Commits</h3>
              <p className="text-yellow-700 mb-4">
                A standardized format for commit messages that makes history more readable and enables automated tools.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">type(scope): description</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Examples:</p>
                    <div className="space-y-1">
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">feat(auth): add OAuth2 authentication</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">fix(api): resolve user data fetching issue</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">docs(readme): update installation instructions</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">style(ui): format code according to style guide</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">refactor(database): optimize user queries</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">test(unit): add tests for user service</code>
                      <code className="text-xs bg-gray-100 p-2 rounded-sm block">chore(deps): update dependencies</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Commit Message Structure</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Subject Line (50 chars or less):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">feat: add user authentication system</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Body (72 chars per line):</p>
                    <pre className="text-xs bg-gray-100 p-2 rounded-sm overflow-x-auto">
{`feat: add user authentication system

- Implement JWT token-based authentication
- Add login/logout functionality
- Create user registration endpoint
- Add password hashing with bcrypt

Closes #123`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Good vs Bad Commit Messages</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-green-700 mb-2">✅ Good Examples</h4>
                  <ul className="text-green-600 text-sm space-y-1">
                    <li>• "feat: add user authentication"</li>
                    <li>• "fix: resolve login validation bug"</li>
                    <li>• "docs: update API documentation"</li>
                    <li>• "refactor: simplify user service logic"</li>
                    <li>• "test: add unit tests for auth module"</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">❌ Bad Examples</h4>
                  <ul className="text-red-600 text-sm space-y-1">
                    <li>• "fixed stuff"</li>
                    <li>• "wip"</li>
                    <li>• "updates"</li>
                    <li>• "bug fix"</li>
                    <li>• "commit"</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Viewing Commits</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Commit History Commands</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">View commit history:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">One-line format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --oneline</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Graph format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --graph --oneline --all</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show specific commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit stats:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --stat</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Filtering Commits</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By author:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --author="John Doe"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By date range:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --since="2023-01-01" --until="2023-12-31"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -- filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">By message content:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log --grep="bug fix"</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Commit Metadata</h2>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Understanding Commit Information</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Commit Hash</h4>
                <p className="text-gray-600 text-sm">
                  A unique 40-character SHA-1 hash that identifies the commit. Example: <code>a1b2c3d4e5f6...</code>
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Author</h4>
                <p className="text-gray-600 text-sm">
                  The person who created the commit, including name and email.
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Committer</h4>
                <p className="text-gray-600 text-sm">
                  The person who applied the commit (usually same as author, but can differ in some cases).
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Date</h4>
                <p className="text-gray-600 text-sm">
                  When the commit was created, stored in Unix timestamp format.
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Parent</h4>
                <p className="text-gray-600 text-sm">
                  Reference to the previous commit(s) in the history.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Commit Workflows</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Feature Development Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2 text-sm">
                  <p><strong>1.</strong> Create feature branch</p>
                  <p><strong>2.</strong> Make incremental changes</p>
                  <p><strong>3.</strong> Commit each logical change with clear message</p>
                  <p><strong>4.</strong> Push commits to remote</p>
                  <p><strong>5.</strong> Create pull request</p>
                  <p><strong>6.</strong> Squash commits if needed during merge</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Bug Fix Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2 text-sm">
                  <p><strong>1.</strong> Create hotfix branch from main</p>
                  <p><strong>2.</strong> Make minimal changes to fix the bug</p>
                  <p><strong>3.</strong> Commit with descriptive message</p>
                  <p><strong>4.</strong> Test the fix thoroughly</p>
                  <p><strong>5.</strong> Merge back to main and release</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Refactoring Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2 text-sm">
                  <p><strong>1.</strong> Create refactor branch</p>
                  <p><strong>2.</strong> Make one change at a time</p>
                  <p><strong>3.</strong> Commit each change separately</p>
                  <p><strong>4.</strong> Ensure tests pass after each commit</p>
                  <p><strong>5.</strong> Use clear commit messages explaining the refactor</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Commit Best Practices</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Write clear, descriptive commit messages</li>
                  <li>• Use conventional commit format</li>
                  <li>• Keep commits atomic and focused</li>
                  <li>• Include issue numbers when relevant</li>
                  <li>• Review commits before pushing</li>
                  <li>• Use meaningful commit messages for future reference</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
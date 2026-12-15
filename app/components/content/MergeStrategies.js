import { GitMerge, GitBranch, GitCommit, ArrowRight, AlertTriangle, CheckCircle, Settings } from 'lucide-react';

export default function MergeStrategies() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitMerge className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Merge Strategies</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git offers several merge strategies to combine changes from different branches. Understanding these strategies 
            helps you choose the right approach for your workflow and avoid common pitfalls.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is a Merge Strategy?</h2>
            <p className="text-gray-700 mb-4">
              A merge strategy determines how Git combines changes from different branches. Different strategies are 
              suited for different scenarios and team workflows.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-sm text-center">
                <GitMerge className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Fast-Forward</h4>
                <p className="text-gray-600 text-sm">Linear history</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <GitMerge className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Recursive</h4>
                <p className="text-gray-600 text-sm">Three-way merge</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <GitMerge className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Octopus</h4>
                <p className="text-gray-600 text-sm">Multiple branches</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Fast-Forward Merge</h2>
          
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-green-800 mb-3">When and How It Works</h3>
            <p className="text-green-700 mb-4">
              A fast-forward merge occurs when there are no new commits on the target branch since the feature branch was created. 
              Git simply moves the pointer forward, creating a linear history.
            </p>
            <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Perform fast-forward merge:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge feature-branch</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Force fast-forward only:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge --ff-only feature-branch</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Prevent fast-forward:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge --no-ff feature-branch</code>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-green-700 mb-2">✅ Advantages</h4>
                <ul className="text-green-600 text-sm space-y-1">
                  <li>• Clean, linear history</li>
                  <li>• No merge commits</li>
                  <li>• Simple to understand</li>
                  <li>• Fast execution</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages</h4>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• Loses branch context</li>
                  <li>• Can't be used if branches diverged</li>
                  <li>• Harder to revert entire feature</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recursive Merge (Three-Way)</h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">The Default Strategy</h3>
            <p className="text-blue-700 mb-4">
              Recursive merge is Git's default strategy when branches have diverged. It creates a new merge commit 
              that combines changes from both branches.
            </p>
            <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Default recursive merge:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge feature-branch</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Explicit recursive merge:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -s recursive feature-branch</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">With strategy options:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -s recursive -X theirs feature-branch</code>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-blue-700 mb-2">✅ Advantages</h4>
                <ul className="text-blue-600 text-sm space-y-1">
                  <li>• Preserves branch history</li>
                  <li>• Handles conflicts intelligently</li>
                  <li>• Works with diverged branches</li>
                  <li>• Creates meaningful merge commits</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages</h4>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• Creates merge commits</li>
                  <li>• Can create complex history</li>
                  <li>• May require conflict resolution</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recursive Strategy Options</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Ours vs Theirs</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Prefer our changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X ours feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Prefer their changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X theirs feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Ignore whitespace conflicts:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X ignore-space-change feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Ignore all whitespace:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X ignore-all-space feature-branch</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Patience and Histogram</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Patience algorithm:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X patience feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Histogram algorithm:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X histogram feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Minimal algorithm:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -X minimal feature-branch</code>
                  </div>
                </div>
                <p className="text-indigo-700 text-sm mt-3">
                  These algorithms can produce better merge results for certain types of changes, especially when 
                  dealing with moved or refactored code.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Octopus Merge</h2>
          
          <div className="bg-purple-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">Multiple Branch Merging</h3>
            <p className="text-purple-700 mb-4">
              Octopus merge allows you to merge multiple branches at once. It's useful for consolidating several 
              feature branches into a single branch.
            </p>
            <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Merge multiple branches:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge branch1 branch2 branch3</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Explicit octopus strategy:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -s octopus branch1 branch2 branch3</code>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-purple-700 mb-2">✅ Advantages</h4>
                <ul className="text-purple-600 text-sm space-y-1">
                  <li>• Merge multiple branches at once</li>
                  <li>• Efficient for consolidating features</li>
                  <li>• Single merge commit for multiple branches</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages</h4>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• Cannot resolve conflicts</li>
                  <li>• Requires conflict-free branches</li>
                  <li>• Complex to understand</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Subtree Merge</h2>
          
          <div className="bg-red-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-red-800 mb-3">For Subtree Integration</h3>
            <p className="text-red-700 mb-4">
              Subtree merge is used when you want to merge a branch into a subdirectory of your current branch. 
              It's useful for integrating external projects or libraries.
            </p>
            <div className="bg-white p-4 rounded-sm border-l-4 border-red-500">
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Subtree merge:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -s subtree --prefix=lib/ external-lib</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">With strategy options:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge -s subtree -X theirs --prefix=lib/ external-lib</code>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-red-700 mb-2">✅ Advantages</h4>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• Integrate external projects</li>
                  <li>• Maintain separate histories</li>
                  <li>• Useful for vendoring</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages</h4>
                <ul className="text-red-600 text-sm space-y-1">
                  <li>• Complex to understand</li>
                  <li>• Can create confusing history</li>
                  <li>• Difficult to maintain</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Merge Strategy Selection</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Feature Branch Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Recommended:</strong> Fast-forward merge with <code>--ff-only</code></p>
                  <p><strong>Alternative:</strong> Recursive merge with <code>--no-ff</code> for feature tracking</p>
                  <p><strong>When:</strong> Merging feature branches back to main/develop</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Release Branch Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Recommended:</strong> Recursive merge (default)</p>
                  <p><strong>Strategy options:</strong> Use <code>-X theirs</code> for release fixes</p>
                  <p><strong>When:</strong> Merging hotfixes or release branches</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Integration Workflow</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2 text-sm">
                  <p><strong>Recommended:</strong> Octopus merge for multiple features</p>
                  <p><strong>Alternative:</strong> Sequential recursive merges</p>
                  <p><strong>When:</strong> Consolidating multiple feature branches</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Merge Techniques</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Merge with Rebase</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Rebase then merge:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git rebase main && git checkout main && git merge feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Interactive rebase:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git rebase -i main</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Rebase with merge strategy:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git rebase --strategy=recursive main</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Squash Merge</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Squash all commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge --squash feature-branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Squash with commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git merge --squash feature-branch && git commit -m "Squashed feature"</code>
                  </div>
                </div>
                <p className="text-indigo-700 text-sm mt-3">
                  Squash merge combines all commits from a branch into a single commit, useful for cleaning up 
                  feature branch history.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-sm">
            <div className="flex">
              <Settings className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Merge Strategy Best Practices</h3>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Use fast-forward merges for feature branches when possible</li>
                  <li>• Use recursive merges for diverged branches</li>
                  <li>• Use <code>--ff-only</code> to enforce clean history</li>
                  <li>• Use <code>--no-ff</code> to preserve feature branch context</li>
                  <li>• Use squash merges to clean up feature branch history</li>
                  <li>• Choose strategy based on your team's workflow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
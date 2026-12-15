import { GitCompare, FileText, Eye, Plus, Minus, ArrowRight, Code, Download } from 'lucide-react';

export default function Diff() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <GitCompare className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Diffs & Patches</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Diffs are the core of version control - they show exactly what changed between different versions of your code. 
            Understanding diffs helps you review changes, understand history, and apply patches.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is a Diff?</h2>
            <p className="text-gray-700 mb-4">
              A diff shows the differences between two versions of a file or set of files. It uses a standardized format 
              to display additions, deletions, and modifications in a human-readable way.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-sm text-center">
                <Plus className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Additions</h4>
                <p className="text-gray-600 text-sm">New lines (green +)</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <Minus className="w-6 h-6 text-red-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Deletions</h4>
                <p className="text-gray-600 text-sm">Removed lines (red -)</p>
              </div>
              <div className="bg-white p-4 rounded-sm text-center">
                <ArrowRight className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Context</h4>
                <p className="text-gray-600 text-sm">Unchanged lines</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic Diff Commands</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Working Directory Diffs</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show all changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show specific file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show word-level changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --word-diff</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show colorized diff:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --color</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show diff with context:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -U5</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Staged Diffs</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show staged changes:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --cached</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Alternative syntax:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --staged</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show staged vs working:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff HEAD</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show staged file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --cached filename.txt</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Commit Diffs</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show last commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show specific commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit without diff:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show --stat commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show commit name only:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git show --name-only commit-hash</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Comparing Different Versions</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Commit Comparisons</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare two commits:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1 commit2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare with parent:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit-hash^ commit-hash</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare ranges:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1..commit2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare branches:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff branch1..branch2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare with remote:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff origin/main</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">File Comparisons</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare specific file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1 commit2 -- filename.txt</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare file patterns:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1 commit2 -- "*.js"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Compare directories:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff commit1 commit2 -- src/</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show file history:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git log -p -- filename.txt</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Diff Options</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Diff Formatting</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Unified format (default):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -U3</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Context format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -C3</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Side-by-side format:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --side-by-side</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Word diff:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --word-diff=color</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Ignore whitespace:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -w</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Diff Statistics</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show stats:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --stat</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show numstat:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --numstat</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show shortstat:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --shortstat</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show summary:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --summary</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Special Diff Types</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Binary file diff:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --binary</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Ignore case:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -i</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show function names:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff --function-context</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Show renames:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git diff -M</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Patches</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Creating Patches</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Create patch from last commit:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git format-patch -1</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Create patch from range:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git format-patch commit1..commit2</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Create patch with subject:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git format-patch -1 --subject-prefix="PATCH"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Create patch to file:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">{'git diff > changes.patch'}</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Applying Patches</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Apply patch:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git apply patch-file.patch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Apply with 3-way merge:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git apply --3way patch-file.patch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Apply from email:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">{'git am < email.patch'}</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Check if patch applies:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git apply --check patch-file.patch</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Understanding Diff Output</h2>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Diff Format Explanation</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Header Information</h4>
                <pre className="text-xs bg-gray-100 p-2 rounded-sm overflow-x-auto">
{`diff --git a/file.txt b/file.txt
index 1234567..abcdefg 100644
--- a/file.txt
+++ b/file.txt`}
                </pre>
                <p className="text-gray-600 text-sm mt-2">
                  Shows file names, mode, and hash information
                </p>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Hunk Information</h4>
                <pre className="text-xs bg-gray-100 p-2 rounded-sm overflow-x-auto">
{`@@ -1,3 +1,4 @@
 This is unchanged context
-This line was removed
+This line was added
 This is more unchanged context`}
                </pre>
                <p className="text-gray-600 text-sm mt-2">
                  Shows line numbers and the actual changes
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Diff Tools and GUIs</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">External Diff Tools</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Configure external tool:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global diff.tool vimdiff</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Use external tool:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git difftool</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Configure merge tool:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global merge.tool vimdiff</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Popular tools:</p>
                    <p className="text-gray-600 text-sm">vimdiff, kdiff3, meld, beyond compare, p4merge</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">GUI Diff Tools</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">GitKraken:</p>
                    <p className="text-gray-600 text-sm">Visual diff with side-by-side comparison</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">SourceTree:</p>
                    <p className="text-gray-600 text-sm">Built-in diff viewer with syntax highlighting</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">GitHub Desktop:</p>
                    <p className="text-gray-600 text-sm">Simple diff interface for basic needs</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">VS Code:</p>
                    <p className="text-gray-600 text-sm">Integrated diff viewer with Git extension</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <Eye className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Diff Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use <code>git diff</code> to review changes before committing</li>
                  <li>• Use <code>git diff --cached</code> to review staged changes</li>
                  <li>• Use <code>git show</code> to examine specific commits</li>
                  <li>• Use patches for sharing changes between repositories</li>
                  <li>• Configure external diff tools for complex comparisons</li>
                  <li>• Use <code>--word-diff</code> for fine-grained change analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
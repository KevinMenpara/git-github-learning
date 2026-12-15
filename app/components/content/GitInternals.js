import { Database, FileText, GitCommit, GitBranch, AlertTriangle, CheckCircle } from 'lucide-react';

export default function GitInternals() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Database className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Internals</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Understanding Git's internal structure helps you work more effectively with the tool and troubleshoot complex issues. Git stores everything as objects in a content-addressable database.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Git Object Types</h2>
            <p className="text-gray-700 mb-4">
              Git has four main object types: blobs, trees, commits, and tags. Each object is identified by a SHA-1 hash and stored in the <code>.git/objects</code> directory.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <FileText className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Blob Objects</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Store file contents</li>
                  <li>• Identified by SHA-1 hash</li>
                  <li>• Immutable once created</li>
                  <li>• Compressed with zlib</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitCommit className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Tree Objects</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Represent directory structure</li>
                  <li>• Point to blobs and other trees</li>
                  <li>• Store file modes and names</li>
                  <li>• Create the file system snapshot</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Working with Git Objects</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Inspecting Objects</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git cat-file -t &lt;hash&gt;</code> (show object type)</li>
                <li>• <code>git cat-file -s &lt;hash&gt;</code> (show object size)</li>
                <li>• <code>git cat-file -p &lt;hash&gt;</code> (show object contents)</li>
                <li>• <code>git hash-object &lt;file&gt;</code> (calculate hash)</li>
                <li>• <code>git hash-object -w &lt;file&gt;</code> (write object)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Finding Objects</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git rev-parse &lt;ref&gt;</code> (resolve reference to hash)</li>
                <li>• <code>git name-rev &lt;hash&gt;</code> (find name for hash)</li>
                <li>• <code>git log --oneline --graph</code> (visualize commit graph)</li>
                <li>• <code>git show &lt;hash&gt;</code> (show object details)</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Object Storage</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>.git/objects/&lt;first-two-chars&gt;/&lt;remaining-chars&gt;</code></li>
                <li>• <code>git verify-pack -v .git/objects/pack/*.idx</code> (inspect packs)</li>
                <li>• <code>git count-objects -v</code> (count objects and size)</li>
                <li>• <code>git gc</code> (garbage collect and pack objects)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">References and HEAD</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Reference Types</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>refs/heads/&lt;branch&gt;</code> (branch references)</li>
                <li>• <code>refs/remotes/&lt;remote&gt;/&lt;branch&gt;</code> (remote tracking)</li>
                <li>• <code>refs/tags/&lt;tag&gt;</code> (tag references)</li>
                <li>• <code>HEAD</code> (current branch or detached HEAD)</li>
                <li>• <code>ORIG_HEAD</code> (previous HEAD state)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Working with References</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git update-ref refs/heads/&lt;branch&gt; &lt;commit&gt;</code></li>
                <li>• <code>git symbolic-ref HEAD refs/heads/&lt;branch&gt;</code></li>
                <li>• <code>git for-each-ref --format='%(refname) %(objectname)'</code></li>
                <li>• <code>git show-ref</code> (show all references)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Internal Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Low-Level Commands</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git write-tree</code> (create tree from index)</li>
                <li>• <code>git commit-tree &lt;tree&gt; -p &lt;parent&gt;</code> (create commit)</li>
                <li>• <code>git update-index --add &lt;file&gt;</code> (add to index)</li>
                <li>• <code>git ls-files --stage</code> (show index contents)</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Object Packing</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git pack-objects</code> (create pack files)</li>
                <li>• <code>git unpack-objects</code> (extract from pack)</li>
                <li>• <code>git index-pack</code> (index pack file)</li>
                <li>• <code>git verify-pack</code> (verify pack integrity)</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Repository Maintenance</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>git fsck</code> (check repository integrity)</li>
                <li>• <code>git prune</code> (remove unreachable objects)</li>
                <li>• <code>git repack</code> (repack objects)</li>
                <li>• <code>git reflog expire</code> (expire reflog entries)</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use high-level commands when possible</li>
                  <li>• Understand object relationships for debugging</li>
                  <li>• Regular repository maintenance with <code>git gc</code></li>
                  <li>• Monitor repository size and object count</li>
                  <li>• Use <code>git fsck</code> for integrity checks</li>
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
                  <li>• Low-level commands can corrupt repository</li>
                  <li>• Manual object manipulation is error-prone</li>
                  <li>• Some operations are irreversible</li>
                  <li>• Always backup before experimental operations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
import { HardDrive, FileText, GitCommit, AlertTriangle, CheckCircle, Download } from 'lucide-react';

export default function GitLFS() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <HardDrive className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git LFS (Large File Storage)</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git LFS (Large File Storage) is an extension to Git that handles large files efficiently by storing them separately from the main repository. This is essential for projects with large binary files like images, videos, or datasets.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Git LFS?</h2>
            <p className="text-gray-700 mb-4">
              Git LFS replaces large files with small pointer files in your repository and stores the actual file contents on a separate LFS server. This keeps your repository small and fast while still tracking large files.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <FileText className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Benefits</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Faster repository operations</li>
                  <li>• Reduced storage requirements</li>
                  <li>• Better network performance</li>
                  <li>• Version control for large files</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <AlertTriangle className="w-6 h-6 text-yellow-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Considerations</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Requires LFS server setup</li>
                  <li>• Additional complexity</li>
                  <li>• Network dependency for file access</li>
                  <li>• Team coordination needed</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Installation and Setup</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Installation</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git lfs install</code> (install LFS hooks)</li>
                <li>• <code>git lfs install --system</code> (system-wide installation)</li>
                <li>• <code>git lfs install --local</code> (repository-only)</li>
                <li>• <code>git lfs version</code> (check installation)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Configuration</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git lfs track "*.psd"</code> (track file types)</li>
                <li>• <code>git lfs track "*.zip"</code> (track archives)</li>
                <li>• <code>git lfs track "assets/**"</code> (track directories)</li>
                <li>• <code>git lfs untrack "*.tmp"</code> (untrack file types)</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Server Setup</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git config lfs.url https://lfs-server.com</code> (set LFS server)</li>
                <li>• <code>git config lfs.batchsize 100</code> (batch size for transfers)</li>
                <li>• <code>git config lfs.concurrenttransfers 8</code> (concurrent transfers)</li>
                <li>• <code>git config lfs.contenttype false</code> (disable content type)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic LFS Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Tracking Files</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git lfs track "*.pdf"</code> (add tracking pattern)</li>
                <li>• <code>git add .gitattributes</code> (commit tracking rules)</li>
                <li>• <code>git add large-file.pdf</code> (add large file)</li>
                <li>• <code>git commit -m "Add large PDF file"</code> (commit changes)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Managing LFS Files</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git lfs ls-files</code> (list LFS files)</li>
                <li>• <code>git lfs status</code> (show LFS status)</li>
                <li>• <code>git lfs pull</code> (download LFS files)</li>
                <li>• <code>git lfs push</code> (upload LFS files)</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Cloning and Fetching</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git clone &lt;url&gt;</code> (clone with LFS)</li>
                <li>• <code>git lfs clone &lt;url&gt;</code> (explicit LFS clone)</li>
                <li>• <code>git lfs fetch --all</code> (fetch all LFS objects)</li>
                <li>• <code>git lfs fetch --recent</code> (fetch recent LFS objects)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced LFS Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">LFS Migration</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git lfs migrate import --include="*.psd"</code> (migrate existing files)</li>
                <li>• <code>git lfs migrate import --everything</code> (migrate all large files)</li>
                <li>• <code>git lfs migrate info</code> (show migration info)</li>
                <li>• <code>git lfs migrate export --include="*.psd" --to=remote</code> (export to remote)</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">LFS Filters</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git lfs filter-process</code> (process LFS filters)</li>
                <li>• <code>git lfs filter-process --skip</code> (skip filter processing)</li>
                <li>• <code>git config filter.lfs.clean "git-lfs clean -- %f"</code> (clean filter)</li>
                <li>• <code>git config filter.lfs.smudge "git-lfs smudge -- %f"</code> (smudge filter)</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">LFS Maintenance</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>git lfs prune</code> (remove unused LFS objects)</li>
                <li>• <code>git lfs dedup</code> (deduplicate LFS objects)</li>
                <li>• <code>git lfs env</code> (show LFS environment)</li>
                <li>• <code>git lfs logs</code> (show LFS logs)</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Track file types, not individual files</li>
                  <li>• Commit <code>.gitattributes</code> before adding large files</li>
                  <li>• Use appropriate file size thresholds</li>
                  <li>• Set up LFS server with proper authentication</li>
                  <li>• Monitor LFS storage usage</li>
                  <li>• Document LFS setup for your team</li>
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
                  <li>• LFS requires server-side support</li>
                  <li>• Migration can be complex for existing repos</li>
                  <li>• Network dependency for file access</li>
                  <li>• Some Git operations may be slower</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
import { Zap, GitCommit, Database, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function PerformanceOptimization() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Zap className="w-8 h-8 text-yellow-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Performance Optimization</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git performance can significantly impact development workflow, especially in large repositories. Understanding optimization techniques helps maintain fast and efficient operations.
          </p>

          <div className="bg-linear-to-r from-yellow-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Performance Factors</h2>
            <p className="text-gray-700 mb-4">
              Git performance is affected by repository size, object count, network conditions, and system resources. Large repositories with many files, commits, or branches can become slow.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Database className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Repository Size</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Number of objects</li>
                  <li>• File sizes and types</li>
                  <li>• Commit history depth</li>
                  <li>• Branch count</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Clock className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">System Factors</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Disk I/O speed</li>
                  <li>• CPU performance</li>
                  <li>• Memory availability</li>
                  <li>• Network bandwidth</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Repository Optimization</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Garbage Collection</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git gc</code> (regular cleanup)</li>
                <li>• <code>git gc --aggressive</code> (thorough cleanup)</li>
                <li>• <code>git gc --prune=now</code> (immediate pruning)</li>
                <li>• <code>git config gc.auto 256</code> (auto-gc threshold)</li>
                <li>• <code>git config gc.reflogExpire 90.days</code> (reflog expiration)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Object Packing</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git repack -a -d --depth=250 --window=250</code> (optimize packs)</li>
                <li>• <code>git repack -a -d -f --depth=250 --window=250</code> (force repack)</li>
                <li>• <code>git config pack.windowMemory 100m</code> (pack memory limit)</li>
                <li>• <code>git config pack.packSizeLimit 50m</code> (pack size limit)</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Index Optimization</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>git update-index --index-version 4</code> (use v4 index)</li>
                <li>• <code>git config core.untrackedCache true</code> (enable untracked cache)</li>
                <li>• <code>git config core.fsmonitor true</code> (enable fsmonitor)</li>
                <li>• <code>git config core.preloadIndex true</code> (preload index)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Network Optimization</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Fetch and Push Optimization</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git config fetch.parallel 0</code> (disable parallel fetch)</li>
                <li>• <code>git config fetch.unshallow true</code> (convert shallow to full)</li>
                <li>• <code>git config push.useBitmaps true</code> (use bitmaps for push)</li>
                <li>• <code>git config http.postBuffer 524288000</code> (increase buffer size)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Protocol Optimization</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git config protocol.version 2</code> (use Git protocol v2)</li>
                <li>• <code>git config http.version HTTP/1.1</code> (HTTP version)</li>
                <li>• <code>git config http.lowSpeedLimit 0</code> (disable speed limit)</li>
                <li>• <code>git config http.lowSpeedTime 999999</code> (increase timeout)</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Compression and Transfer</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git config core.compression 9</code> (maximum compression)</li>
                <li>• <code>git config core.deltaBaseCacheLimit 512m</code> (delta cache)</li>
                <li>• <code>git config pack.deltaCacheSize 512m</code> (pack delta cache)</li>
                <li>• <code>git config pack.threads 0</code> (use all CPU cores)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Optimization Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Shallow Clones</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <code>git clone --depth 1 &lt;url&gt;</code> (shallow clone)</li>
                <li>• <code>git fetch --depth 1</code> (shallow fetch)</li>
                <li>• <code>git fetch --unshallow</code> (convert to full clone)</li>
                <li>• <code>git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"</code></li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Partial Clones</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>git clone --filter=blob:none &lt;url&gt;</code> (no blobs)</li>
                <li>• <code>git clone --filter=tree:0 &lt;url&gt;</code> (no trees)</li>
                <li>• <code>git fetch --filter=blob:limit=1m</code> (limit blob size)</li>
                <li>• <code>git config uploadpack.allowFilter true</code> (enable filters)</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Sparse Checkout</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>git sparse-checkout init --cone</code> (initialize sparse checkout)</li>
                <li>• <code>git sparse-checkout set &lt;dir&gt;</code> (set sparse paths)</li>
                <li>• <code>git sparse-checkout add &lt;dir&gt;</code> (add sparse paths)</li>
                <li>• <code>git config core.sparseCheckout true</code> (enable sparse checkout)</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Regular garbage collection and repacking</li>
                  <li>• Use appropriate compression levels</li>
                  <li>• Monitor repository size and growth</li>
                  <li>• Use shallow clones for CI/CD</li>
                  <li>• Configure appropriate timeouts and buffers</li>
                  <li>• Use sparse checkout for large monorepos</li>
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
                  <li>• Aggressive optimization can be time-consuming</li>
                  <li>• Some optimizations require specific Git versions</li>
                  <li>• Network optimizations depend on server support</li>
                  <li>• Shallow clones limit access to history</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
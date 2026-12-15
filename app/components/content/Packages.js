import { Package, Download, Settings, AlertTriangle, CheckCircle, Lock } from 'lucide-react';

export default function Packages() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Package className="w-8 h-8 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Packages</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Packages is a package hosting service that allows you to host your software packages privately or publicly and use them as dependencies in your projects.
          </p>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are GitHub Packages?</h2>
            <p className="text-gray-700 mb-4">
              GitHub Packages is a fully integrated package management service that makes it easy to publish, consume, and manage packages alongside your source code.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Package className="w-6 h-6 text-purple-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Supported Package Types</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• npm (JavaScript/Node.js)</li>
                  <li>• Docker (container images)</li>
                  <li>• Maven (Java)</li>
                  <li>• NuGet (.NET)</li>
                  <li>• RubyGems (Ruby)</li>
                  <li>• Composer (PHP)</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Download className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Private and public packages</li>
                  <li>• Version management</li>
                  <li>• Access control</li>
                  <li>• CI/CD integration</li>
                  <li>• Dependency management</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Setting Up GitHub Packages</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Repository Setup</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Create a new repository or use existing one</li>
                <li>• Enable GitHub Packages in repository settings</li>
                <li>• Configure package type and settings</li>
                <li>• Set up authentication tokens</li>
                <li>• Configure package registry URLs</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Authentication</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Use Personal Access Token (PAT) with packages scope</li>
                <li>• Use GitHub Actions secrets for CI/CD</li>
                <li>• Configure .npmrc for npm packages</li>
                <li>• Set up Docker login for container images</li>
                <li>• Configure Maven settings.xml for Java packages</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Package Types and Configuration</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">npm Packages</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Configure <code>package.json</code> with repository information</li>
                <li>• Set up <code>.npmrc</code> file for authentication</li>
                <li>• Use <code>npm publish</code> to publish packages</li>
                <li>• Configure scoped packages (@username/package-name)</li>
                <li>• Set up automated publishing with GitHub Actions</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Docker Images</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Use <code>ghcr.io</code> as registry</li>
                <li>• Tag images with <code>ghcr.io/username/repo:tag</code></li>
                <li>• Use <code>docker push</code> to publish</li>
                <li>• Configure Docker login with PAT</li>
                <li>• Set up automated builds with Actions</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Maven Packages</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Configure <code>pom.xml</code> with distribution management</li>
                <li>• Set up <code>settings.xml</code> for authentication</li>
                <li>• Use <code>mvn deploy</code> to publish</li>
                <li>• Configure repository URLs and credentials</li>
                <li>• Set up automated publishing workflows</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Publishing Packages</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Manual Publishing</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>npm:</strong> <code>npm publish</code></li>
                <li>• <strong>Docker:</strong> <code>docker push ghcr.io/username/repo:tag</code></li>
                <li>• <strong>Maven:</strong> <code>mvn deploy</code></li>
                <li>• <strong>NuGet:</strong> <code>dotnet nuget push</code></li>
                <li>• <strong>RubyGems:</strong> <code>gem push</code></li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Automated Publishing</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Use GitHub Actions for automated publishing</li>
                <li>• Publish on release creation</li>
                <li>• Publish on tag push</li>
                <li>• Publish on successful CI builds</li>
                <li>• Use semantic versioning for releases</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Version Management</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Use semantic versioning (MAJOR.MINOR.PATCH)</li>
                <li>• Tag releases with version numbers</li>
                <li>• Use pre-release versions (alpha, beta, rc)</li>
                <li>• Maintain changelog for each version</li>
                <li>• Deprecate old versions when needed</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Consuming Packages</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Installing Packages</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <strong>npm:</strong> <code>npm install @username/package-name</code></li>
                <li>• <strong>Docker:</strong> <code>docker pull ghcr.io/username/repo:tag</code></li>
                <li>• <strong>Maven:</strong> Add dependency to <code>pom.xml</code></li>
                <li>• <strong>NuGet:</strong> <code>dotnet add package PackageName</code></li>
                <li>• <strong>RubyGems:</strong> <code>gem install package-name</code></li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Authentication for Consumption</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Configure registry authentication</li>
                <li>• Use environment variables for tokens</li>
                <li>• Set up CI/CD secrets for automated builds</li>
                <li>• Configure package managers to use GitHub Packages</li>
                <li>• Handle private package access</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Access Control</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• <strong>Private packages:</strong> Only accessible to repository collaborators</li>
                <li>• <strong>Public packages:</strong> Accessible to everyone</li>
                <li>• <strong>Organization packages:</strong> Shared within organization</li>
                <li>• <strong>Team access:</strong> Grant access to specific teams</li>
                <li>• <strong>Fine-grained permissions:</strong> Read/write/admin access</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Package Security</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• <strong>Dependency scanning:</strong> Detect vulnerabilities</li>
                <li>• <strong>License compliance:</strong> Check package licenses</li>
                <li>• <strong>Code signing:</strong> Verify package authenticity</li>
                <li>• <strong>Access logs:</strong> Monitor package usage</li>
                <li>• <strong>Rate limiting:</strong> Prevent abuse</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">CI/CD Integration</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• <strong>Automated testing:</strong> Test packages before publishing</li>
                <li>• <strong>Quality gates:</strong> Enforce quality standards</li>
                <li>• <strong>Release automation:</strong> Automated versioning and publishing</li>
                <li>• <strong>Dependency updates:</strong> Automated security updates</li>
                <li>• <strong>Multi-platform builds:</strong> Build for different platforms</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Package Migration</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Migrate from npm registry to GitHub Packages</li>
                <li>• Migrate from Docker Hub to GitHub Container Registry</li>
                <li>• Migrate from Maven Central to GitHub Packages</li>
                <li>• Update all consuming projects</li>
                <li>• Maintain backward compatibility</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Monorepo Packages</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Publish multiple packages from single repository</li>
                <li>• Use workspaces for package management</li>
                <li>• Configure package interdependencies</li>
                <li>• Set up automated publishing for all packages</li>
                <li>• Manage version consistency across packages</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Package Analytics</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Track package downloads and usage</li>
                <li>• Monitor package performance</li>
                <li>• Analyze dependency graphs</li>
                <li>• Track package adoption</li>
                <li>• Generate usage reports</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use semantic versioning for all packages</li>
                  <li>• Write comprehensive documentation</li>
                  <li>• Include examples and usage instructions</li>
                  <li>• Set up automated testing and publishing</li>
                  <li>• Monitor package security and dependencies</li>
                  <li>• Maintain backward compatibility</li>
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
                  <li>• Not setting up proper authentication</li>
                  <li>• Publishing sensitive information in packages</li>
                  <li>• Not maintaining package documentation</li>
                  <li>• Breaking backward compatibility</li>
                  <li>• Not testing packages before publishing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
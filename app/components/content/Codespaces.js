import { Monitor, Settings, Terminal, AlertTriangle, CheckCircle, Users } from 'lucide-react';

export default function Codespaces() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Monitor className="w-8 h-8 text-indigo-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Codespaces</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Codespaces is a cloud development environment that provides a complete development environment in the browser or through Visual Studio Code, allowing you to code, build, test, and debug your projects without local setup.
          </p>

          <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are GitHub Codespaces?</h2>
            <p className="text-gray-700 mb-4">
              Codespaces are cloud-hosted development environments that are powered by Visual Studio Code and run on GitHub's infrastructure. They provide instant access to a fully configured development environment.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Terminal className="w-6 h-6 text-indigo-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Cloud-hosted development environment</li>
                  <li>• Pre-configured with project dependencies</li>
                  <li>• Full VS Code experience</li>
                  <li>• Integrated with GitHub workflows</li>
                  <li>• Multi-language support</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Users className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Use Cases</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Quick project setup and onboarding</li>
                  <li>• Collaborative development</li>
                  <li>• Consistent development environments</li>
                  <li>• Resource-intensive development</li>
                  <li>• Cross-platform development</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Getting Started with Codespaces</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Creating a Codespace</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Navigate to your repository on GitHub</li>
                <li>• Click the "Code" button</li>
                <li>• Select "Codespaces" tab</li>
                <li>• Click "Create codespace on main"</li>
                <li>• Wait for the environment to build</li>
                <li>• Start coding in the browser or VS Code</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Access Methods</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <strong>Browser:</strong> Direct access through web interface</li>
                <li>• <strong>VS Code:</strong> Use GitHub Codespaces extension</li>
                <li>• <strong>JetBrains IDEs:</strong> Use GitHub Codespaces plugin</li>
                <li>• <strong>Command Line:</strong> Use GitHub CLI</li>
                <li>• <strong>Mobile:</strong> Limited access through browser</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Configuration and Customization</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Dev Container Configuration</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Create <code>.devcontainer/devcontainer.json</code></li>
                <li>• Define base image and customizations</li>
                <li>• Install additional tools and extensions</li>
                <li>• Configure environment variables</li>
                <li>• Set up port forwarding</li>
                <li>• Define post-create commands</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Dockerfile Configuration</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Create <code>.devcontainer/Dockerfile</code></li>
                <li>• Customize base image</li>
                <li>• Install system dependencies</li>
                <li>• Configure user permissions</li>
                <li>• Set up development tools</li>
                <li>• Optimize for build speed</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">VS Code Settings</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Configure <code>.vscode/settings.json</code></li>
                <li>• Set up recommended extensions</li>
                <li>• Configure debugging settings</li>
                <li>• Set up task configurations</li>
                <li>• Configure linting and formatting</li>
                <li>• Set up Git configurations</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Multi-Container Development</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Use <code>docker-compose.yml</code> for multiple services</li>
                <li>• Set up database containers</li>
                <li>• Configure service dependencies</li>
                <li>• Set up networking between containers</li>
                <li>• Manage persistent data volumes</li>
                <li>• Configure health checks</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Prebuilds</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Automatically build development environments</li>
                <li>• Reduce codespace startup time</li>
                <li>• Configure prebuild triggers</li>
                <li>• Set up branch-specific prebuilds</li>
                <li>• Optimize for frequently used branches</li>
                <li>• Monitor prebuild costs and usage</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Secrets and Environment Variables</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Use repository secrets in codespaces</li>
                <li>• Configure environment-specific variables</li>
                <li>• Set up encrypted secrets</li>
                <li>• Use organization-level secrets</li>
                <li>• Configure user-specific secrets</li>
                <li>• Manage secret rotation</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Collaboration and Sharing</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Team Collaboration</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Share codespace configurations</li>
                <li>• Use consistent development environments</li>
                <li>• Collaborate in real-time</li>
                <li>• Share debugging sessions</li>
                <li>• Use Live Share features</li>
                <li>• Set up team-specific configurations</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Repository Templates</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Create repository templates with codespace configs</li>
                <li>• Standardize project setup</li>
                <li>• Include common development tools</li>
                <li>• Set up automated workflows</li>
                <li>• Configure team best practices</li>
                <li>• Include documentation and examples</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Custom Base Images</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Create custom Docker images for specific needs</li>
                <li>• Optimize for specific programming languages</li>
                <li>• Include pre-installed tools and libraries</li>
                <li>• Set up GPU-enabled environments</li>
                <li>• Configure specialized development tools</li>
                <li>• Optimize for performance and security</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Advanced Networking</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• Configure custom port forwarding</li>
                <li>• Set up VPN connections</li>
                <li>• Configure proxy settings</li>
                <li>• Set up service mesh configurations</li>
                <li>• Configure load balancing</li>
                <li>• Set up monitoring and logging</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Performance Optimization</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Optimize Docker layer caching</li>
                <li>• Use multi-stage builds</li>
                <li>• Configure resource limits</li>
                <li>• Optimize file system operations</li>
                <li>• Use volume mounts for performance</li>
                <li>• Configure build caching strategies</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cost Management and Billing</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Usage Monitoring</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Monitor codespace usage and costs</li>
                <li>• Set up usage alerts and limits</li>
                <li>• Track compute hours and storage</li>
                <li>• Analyze usage patterns</li>
                <li>• Optimize for cost efficiency</li>
                <li>• Set up budget controls</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Resource Management</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Choose appropriate machine types</li>
                <li>• Configure auto-shutdown policies</li>
                <li>• Set up resource quotas</li>
                <li>• Monitor resource utilization</li>
                <li>• Optimize for different workloads</li>
                <li>• Set up cost allocation tags</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use dev containers for consistent environments</li>
                  <li>• Optimize Docker images for faster builds</li>
                  <li>• Set up prebuilds for frequently used branches</li>
                  <li>• Use appropriate machine types for workloads</li>
                  <li>• Configure auto-shutdown to save costs</li>
                  <li>• Document codespace configurations</li>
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
                  <li>• Not configuring auto-shutdown leading to high costs</li>
                  <li>• Using oversized machine types unnecessarily</li>
                  <li>• Not optimizing Docker images for build speed</li>
                  <li>• Forgetting to commit dev container configurations</li>
                  <li>• Not setting up proper resource limits</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
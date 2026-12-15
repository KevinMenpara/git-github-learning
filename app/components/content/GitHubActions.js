import { Zap, GitBranch, Play, AlertTriangle, CheckCircle, Settings } from 'lucide-react';

export default function GitHubActions() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Zap className="w-8 h-8 text-orange-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Actions</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Actions is a continuous integration and continuous deployment (CI/CD) platform that allows you to automate your build, test, and deployment pipeline directly in your GitHub repository.
          </p>

          <div className="bg-linear-to-r from-orange-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are GitHub Actions?</h2>
            <p className="text-gray-700 mb-4">
              GitHub Actions are event-driven workflows that run in response to repository events like pushes, pull requests, or scheduled triggers. They can automate testing, building, and deploying your code.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Play className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Components</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Workflows (YAML files)</li>
                  <li>• Events (triggers)</li>
                  <li>• Jobs (parallel execution)</li>
                  <li>• Steps (sequential tasks)</li>
                  <li>• Actions (reusable units)</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Settings className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Uses</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Automated testing</li>
                  <li>• Code quality checks</li>
                  <li>• Building and packaging</li>
                  <li>• Deployment to environments</li>
                  <li>• Security scanning</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Basic Workflow Structure</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Workflow File</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-sm text-sm overflow-x-auto">
                <pre>{`name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
    - name: Install dependencies
      run: npm ci
    - name: Run tests
      run: npm test`}</pre>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Workflow Components</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>name:</code> Workflow name (optional)</li>
                <li>• <code>on:</code> Events that trigger the workflow</li>
                <li>• <code>jobs:</code> Collection of jobs to run</li>
                <li>• <code>runs-on:</code> Runner environment (ubuntu-latest, windows-latest, etc.)</li>
                <li>• <code>steps:</code> Individual tasks within a job</li>
                <li>• <code>uses:</code> Reusable actions</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Triggers and Events</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Push and Pull Request Events</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>push:</code> Triggered when code is pushed to a branch</li>
                <li>• <code>pull_request:</code> Triggered on PR creation, updates, or merges</li>
                <li>• <code>pull_request_target:</code> Runs in the context of the base branch</li>
                <li>• <code>workflow_dispatch:</code> Manual trigger from GitHub UI</li>
                <li>• <code>schedule:</code> Cron-based scheduled triggers</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Advanced Event Filters</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>branches:</code> Specific branches to trigger on</li>
                <li>• <code>paths:</code> Only trigger when specific files change</li>
                <li>• <code>paths-ignore:</code> Ignore specific file changes</li>
                <li>• <code>types:</code> Specific PR event types (opened, synchronize, etc.)</li>
                <li>• <code>tags:</code> Trigger on tag creation</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Jobs and Steps</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Job Configuration</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>needs:</code> Dependencies between jobs</li>
                <li>• <code>runs-on:</code> Runner environment</li>
                <li>• <code>if:</code> Conditional job execution</li>
                <li>• <code>timeout-minutes:</code> Job timeout</li>
                <li>• <code>strategy:</code> Matrix builds</li>
                <li>• <code>env:</code> Environment variables</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Step Actions</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>uses:</code> Use a reusable action</li>
                <li>• <code>run:</code> Execute shell commands</li>
                <li>• <code>name:</code> Step name for logging</li>
                <li>• <code>if:</code> Conditional step execution</li>
                <li>• <code>with:</code> Input parameters for actions</li>
                <li>• <code>env:</code> Environment variables for the step</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Matrix Builds</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Test against multiple environments simultaneously</li>
                <li>• <code>strategy.matrix:</code> Define matrix dimensions</li>
                <li>• <code>matrix.os:</code> Operating systems</li>
                <li>• <code>matrix.node-version:</code> Node.js versions</li>
                <li>• <code>matrix.exclude:</code> Exclude specific combinations</li>
                <li>• <code>matrix.include:</code> Include additional combinations</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Caching</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <code>actions/cache@v3:</code> Cache dependencies</li>
                <li>• <code>key:</code> Unique cache key</li>
                <li>• <code>path:</code> Paths to cache</li>
                <li>• <code>restore-keys:</code> Fallback cache keys</li>
                <li>• Cache npm, pip, gradle, maven dependencies</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Artifacts</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <code>actions/upload-artifact@v3:</code> Upload build artifacts</li>
                <li>• <code>actions/download-artifact@v3:</code> Download artifacts</li>
                <li>• <code>name:</code> Artifact name</li>
                <li>• <code>path:</code> Paths to upload</li>
                <li>• <code>retention-days:</code> How long to keep artifacts</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Self-Hosted Runners</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Run jobs on your own infrastructure</li>
                <li>• <code>runs-on: self-hosted</code> in workflow</li>
                <li>• Configure runner labels for specific jobs</li>
                <li>• Use for sensitive data or specific hardware</li>
                <li>• Manage runner scaling and maintenance</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Reusable Workflows</h3>
              <ul className="text-cyan-800 space-y-2">
                <li>• Create workflows that can be called by other workflows</li>
                <li>• <code>workflow_call:</code> Event to make workflow reusable</li>
                <li>• <code>inputs:</code> Define input parameters</li>
                <li>• <code>outputs:</code> Define output values</li>
                <li>• <code>uses:</code> Call reusable workflows</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Environment Protection</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• <code>environment:</code> Specify deployment environment</li>
                <li>• <code>environment.url:</code> Set deployment URL</li>
                <li>• <code>environment.protection_rules:</code> Require approvals</li>
                <li>• <code>environment.wait_timer:</code> Delay before deployment</li>
                <li>• <code>environment.deployment_branch_policy:</code> Branch restrictions</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep workflows focused and modular</li>
                  <li>• Use caching to speed up builds</li>
                  <li>• Implement proper error handling</li>
                  <li>• Use secrets for sensitive data</li>
                  <li>• Test workflows in separate branches</li>
                  <li>• Monitor workflow performance and costs</li>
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
                  <li>• Exposing secrets in logs</li>
                  <li>• Not handling workflow failures properly</li>
                  <li>• Creating overly complex workflows</li>
                  <li>• Not using caching effectively</li>
                  <li>• Ignoring security best practices</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
import { Globe, Settings, Lock, AlertTriangle, CheckCircle, Users } from 'lucide-react';

export default function Environments() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Globe className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Environments</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Environments allow you to configure deployment settings and protection rules for different deployment targets like staging, production, and testing environments.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are GitHub Environments?</h2>
            <p className="text-gray-700 mb-4">
              Environments are deployment targets that can have their own protection rules, secrets, and deployment settings. They help manage the deployment process and ensure proper controls for different stages of your application lifecycle.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Settings className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Environment Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Deployment protection rules</li>
                  <li>• Environment-specific secrets</li>
                  <li>• Required reviewers</li>
                  <li>• Wait timers</li>
                  <li>• Deployment branches</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Globe className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Common Environments</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• production (live application)</li>
                  <li>• staging (pre-production testing)</li>
                  <li>• development (integration testing)</li>
                  <li>• testing (automated testing)</li>
                  <li>• qa (quality assurance)</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Setting Up Environments</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Creating Environments</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Go to repository Settings → Environments</li>
                <li>• Click "New environment"</li>
                <li>• Enter environment name (e.g., production, staging)</li>
                <li>• Configure protection rules</li>
                <li>• Add environment secrets</li>
                <li>• Set deployment branches</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Environment Configuration</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <strong>Environment name:</strong> Unique identifier for the environment</li>
                <li>• <strong>URL:</strong> Deployment URL (optional)</li>
                <li>• <strong>Deployment branches:</strong> Restrict to specific branches</li>
                <li>• <strong>Required reviewers:</strong> Users who must approve deployments</li>
                <li>• <strong>Wait timer:</strong> Delay before deployment (minutes)</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Protection Rules</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Required Reviewers</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <strong>Required reviewers:</strong> Specific users or teams</li>
                <li>• <strong>Reviewer count:</strong> Number of required approvals</li>
                <li>• <strong>Dismiss stale reviews:</strong> Reset approvals on new deployments</li>
                <li>• <strong>Allow specified actors to bypass:</strong> Admin override</li>
                <li>• <strong>Restrict to matching branches:</strong> Branch-specific reviewers</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Deployment Branches</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <strong>Deployment branches:</strong> Restrict to specific branches</li>
                <li>• <strong>Branch patterns:</strong> Use wildcards (e.g., main, release/*)</li>
                <li>• <strong>Protected branches:</strong> Only deploy from protected branches</li>
                <li>• <strong>Custom branch policies:</strong> Advanced branch restrictions</li>
                <li>• <strong>Environment-specific branches:</strong> Different branches per environment</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Wait Timer</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <strong>Wait timer:</strong> Delay before deployment (0-43200 minutes)</li>
                <li>• <strong>Production safety:</strong> Prevent immediate deployments</li>
                <li>• <strong>Rollback window:</strong> Time to cancel deployment</li>
                <li>• <strong>Notification period:</strong> Alert stakeholders before deployment</li>
                <li>• <strong>Environment-specific timers:</strong> Different delays per environment</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Environment Secrets</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Managing Secrets</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>Environment secrets:</strong> Secure variables for each environment</li>
                <li>• <strong>Secret names:</strong> Use descriptive names (e.g., DB_PASSWORD)</li>
                <li>• <strong>Secret values:</strong> Encrypted and stored securely</li>
                <li>• <strong>Access control:</strong> Only accessible during deployment</li>
                <li>• <strong>Secret rotation:</strong> Regular updates for security</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Secret Best Practices</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Use different secrets for each environment</li>
                <li>• Never commit secrets to version control</li>
                <li>• Use descriptive secret names</li>
                <li>• Rotate secrets regularly</li>
                <li>• Limit access to environment secrets</li>
                <li>• Use environment variables in workflows</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Environment Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Environment-Specific Workflows</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <code>environment: production</code> in workflow files</li>
                <li>• <code>environment: staging</code> for staging deployments</li>
                <li>• <code>environment: development</code> for development</li>
                <li>• Conditional deployment based on environment</li>
                <li>• Environment-specific build steps</li>
                <li>• Different notification channels per environment</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Deployment Strategies</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <strong>Blue-green deployment:</strong> Zero-downtime deployments</li>
                <li>• <strong>Canary deployment:</strong> Gradual rollout</li>
                <li>• <strong>Rolling deployment:</strong> Incremental updates</li>
                <li>• <strong>Rollback procedures:</strong> Quick reversion</li>
                <li>• <strong>Health checks:</strong> Verify deployment success</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Environment Monitoring</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <strong>Deployment status:</strong> Track deployment progress</li>
                <li>• <strong>Environment health:</strong> Monitor application status</li>
                <li>• <strong>Performance metrics:</strong> Track environment performance</li>
                <li>• <strong>Error tracking:</strong> Monitor for issues</li>
                <li>• <strong>Alerting:</strong> Notify on problems</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Multi-Environment Deployments</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Deploy to multiple environments simultaneously</li>
                <li>• Environment-specific configurations</li>
                <li>• Cross-environment dependencies</li>
                <li>• Environment promotion workflows</li>
                <li>• Automated environment setup</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Environment Templates</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• Create reusable environment configurations</li>
                <li>• Standardize environment setup</li>
                <li>• Template-based environment creation</li>
                <li>• Environment configuration as code</li>
                <li>• Automated environment provisioning</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Environment Isolation</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Complete environment separation</li>
                <li>• Isolated databases and services</li>
                <li>• Environment-specific networking</li>
                <li>• Resource isolation and limits</li>
                <li>• Security boundary enforcement</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Troubleshooting Environments</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Common Issues</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>Deployment blocked:</strong> Protection rules preventing deployment</li>
                <li>• <strong>Missing secrets:</strong> Environment secrets not configured</li>
                <li>• <strong>Reviewer not available:</strong> Required reviewer unavailable</li>
                <li>• <strong>Wait timer expired:</strong> Deployment timeout</li>
                <li>• <strong>Branch restrictions:</strong> Branch not allowed for environment</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Emergency Procedures</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Bypass protection rules for emergencies</li>
                <li>• Use admin permissions to override</li>
                <li>• Document emergency deployment procedures</li>
                <li>• Post-incident review and analysis</li>
                <li>• Update protection rules based on lessons learned</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use different environments for different stages</li>
                  <li>• Implement proper protection rules</li>
                  <li>• Use environment-specific secrets</li>
                  <li>• Set up monitoring and alerting</li>
                  <li>• Document environment procedures</li>
                  <li>• Regular environment maintenance</li>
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
                  <li>• Not setting up proper protection rules</li>
                  <li>• Using the same secrets across environments</li>
                  <li>• Not monitoring environment health</li>
                  <li>• Over-complicating environment setup</li>
                  <li>• Not having emergency procedures</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
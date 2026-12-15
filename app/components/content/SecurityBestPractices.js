import { Shield, Lock, Key, AlertTriangle, CheckCircle, Users } from 'lucide-react';

export default function SecurityBestPractices() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Shield className="w-8 h-8 text-red-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Security & Best Practices</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Security in Git and GitHub is crucial for protecting your code, credentials, and infrastructure. This includes signed commits, secrets management, access control, and following security best practices.
          </p>

          <div className="bg-linear-to-r from-red-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Git Security?</h2>
            <p className="text-gray-700 mb-4">
              Git security encompasses all measures to protect your codebase, credentials, and development environment from unauthorized access, tampering, and other security threats.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Lock className="w-6 h-6 text-red-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Security Areas</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Signed commits and tags</li>
                  <li>• Secrets management</li>
                  <li>• Access control</li>
                  <li>• Repository security</li>
                  <li>• Dependency security</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Key className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Best Practices</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Use strong authentication</li>
                  <li>• Regular security audits</li>
                  <li>• Keep dependencies updated</li>
                  <li>• Follow principle of least privilege</li>
                  <li>• Monitor for suspicious activity</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Signed Commits</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">GPG Key Setup</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>gpg --full-generate-key</code> - Generate new GPG key</li>
                <li>• <code>gpg --list-secret-keys --keyid-format LONG</code> - List keys</li>
                <li>• <code>gpg --armor --export KEY_ID</code> - Export public key</li>
                <li>• Add public key to GitHub account settings</li>
                <li>• Configure Git to use GPG key: <code>git config --global user.signingkey KEY_ID</code></li>
                <li>• Enable automatic signing: <code>git config --global commit.gpgsign true</code></li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Signing Commits and Tags</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git commit -S -m "message"</code> - Sign commit manually</li>
                <li>• <code>git tag -s v1.0.0 -m "Release v1.0.0"</code> - Sign tag</li>
                <li>• <code>git verify-commit COMMIT_HASH</code> - Verify commit signature</li>
                <li>• <code>git verify-tag TAG_NAME</code> - Verify tag signature</li>
                <li>• <code>git log --show-signature</code> - Show commit signatures</li>
                <li>• <code>git config --global tag.gpgsign true</code> - Auto-sign tags</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">SSH Key Authentication</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <code>ssh-keygen -t ed25519 -C "email@example.com"</code> - Generate SSH key</li>
                <li>• <code>ssh-add ~/.ssh/id_ed25519</code> - Add key to SSH agent</li>
                <li>• <code>ssh -T git@github.com</code> - Test SSH connection</li>
                <li>• Add public key to GitHub SSH keys</li>
                <li>• Use SSH URLs for repositories</li>
                <li>• Rotate SSH keys regularly</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Secrets Management</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">GitHub Secrets</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <strong>Repository secrets:</strong> Available to all workflows</li>
                <li>• <strong>Environment secrets:</strong> Specific to deployment environments</li>
                <li>• <strong>Organization secrets:</strong> Shared across repositories</li>
                <li>• <strong>Dependabot secrets:</strong> For automated dependency updates</li>
                <li>• <strong>Codespaces secrets:</strong> For cloud development environments</li>
                <li>• <strong>Variable limits:</strong> 64KB per secret, 100 secrets per repository</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Best Practices for Secrets</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Never commit secrets to version control</li>
                <li>• Use environment-specific secrets</li>
                <li>• Rotate secrets regularly</li>
                <li>• Use least privilege principle</li>
                <li>• Audit secret access regularly</li>
                <li>• Use descriptive secret names</li>
                <li>• Encrypt secrets at rest and in transit</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Common Secret Types</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>API Keys:</strong> External service authentication</li>
                <li>• <strong>Database Credentials:</strong> Connection strings and passwords</li>
                <li>• <strong>OAuth Tokens:</strong> Third-party service access</li>
                <li>• <strong>SSH Keys:</strong> Server access credentials</li>
                <li>• <strong>Certificates:</strong> SSL/TLS certificates</li>
                <li>• <strong>Encryption Keys:</strong> Data encryption/decryption</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Control</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Repository Permissions</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <strong>Read:</strong> View code and issues</li>
                <li>• <strong>Triage:</strong> Manage issues and pull requests</li>
                <li>• <strong>Write:</strong> Push code and manage issues</li>
                <li>• <strong>Maintain:</strong> Manage repository without admin access</li>
                <li>• <strong>Admin:</strong> Full repository access</li>
                <li>• <strong>Owner:</strong> Organization-level access</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Team Management</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Create teams for different access levels</li>
                <li>• Use role-based access control (RBAC)</li>
                <li>• Implement least privilege principle</li>
                <li>• Regular access reviews and audits</li>
                <li>• Remove access when team members leave</li>
                <li>• Use organization-level teams for consistency</li>
              </ul>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Branch Protection</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Require pull request reviews</li>
                <li>• Require status checks to pass</li>
                <li>• Require signed commits</li>
                <li>• Restrict push access to specific users</li>
                <li>• Require linear history</li>
                <li>• Require up-to-date branches</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Security Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Security Scanning</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <strong>Dependabot alerts:</strong> Vulnerability notifications</li>
                <li>• <strong>Code scanning:</strong> Static analysis security testing</li>
                <li>• <strong>Secret scanning:</strong> Detect exposed secrets</li>
                <li>• <strong>Dependency review:</strong> Analyze dependency changes</li>
                <li>• <strong>Security advisories:</strong> Private vulnerability reporting</li>
                <li>• <strong>Automated security updates:</strong> Keep dependencies secure</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Two-Factor Authentication</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Enable 2FA on GitHub account</li>
                <li>• Use authenticator apps (TOTP)</li>
                <li>• Store backup codes securely</li>
                <li>• Require 2FA for organization members</li>
                <li>• Use security keys for additional protection</li>
                <li>• Regular 2FA verification</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Audit Logging</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• Monitor repository access logs</li>
                <li>• Track authentication events</li>
                <li>• Review permission changes</li>
                <li>• Monitor suspicious activity</li>
                <li>• Set up alerting for security events</li>
                <li>• Regular security audits</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Advanced GPG Configuration</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Use subkeys for different purposes</li>
                <li>• Set up key expiration and rotation</li>
                <li>• Configure GPG agent for better UX</li>
                <li>• Use hardware security modules (HSM)</li>
                <li>• Set up key signing parties</li>
                <li>• Configure GPG for CI/CD environments</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Enterprise Security</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Single sign-on (SSO) integration</li>
                <li>• SAML authentication</li>
                <li>• SCIM provisioning</li>
                <li>• Advanced security policies</li>
                <li>• Compliance reporting</li>
                <li>• Security incident response</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Zero Trust Security</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Verify every access attempt</li>
                <li>• Use just-in-time access</li>
                <li>• Implement network segmentation</li>
                <li>• Continuous monitoring</li>
                <li>• Assume breach mentality</li>
                <li>• Regular security assessments</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Security Incident Response</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Incident Response Plan</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>Detection:</strong> Identify security incidents quickly</li>
                <li>• <strong>Assessment:</strong> Evaluate incident severity and scope</li>
                <li>• <strong>Containment:</strong> Limit damage and prevent spread</li>
                <li>• <strong>Eradication:</strong> Remove threat from environment</li>
                <li>• <strong>Recovery:</strong> Restore normal operations</li>
                <li>• <strong>Lessons learned:</strong> Improve security posture</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Common Security Incidents</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <strong>Exposed secrets:</strong> Credentials in code or logs</li>
                <li>• <strong>Unauthorized access:</strong> Compromised accounts</li>
                <li>• <strong>Malicious code:</strong> Supply chain attacks</li>
                <li>• <strong>Data breaches:</strong> Sensitive information exposure</li>
                <li>• <strong>Denial of service:</strong> Service availability issues</li>
                <li>• <strong>Insider threats:</strong> Malicious internal actors</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Security Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use strong, unique passwords and enable 2FA</li>
                  <li>• Sign all commits and tags with GPG</li>
                  <li>• Never commit secrets to version control</li>
                  <li>• Regularly update dependencies and rotate secrets</li>
                  <li>• Follow principle of least privilege</li>
                  <li>• Monitor and audit access regularly</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Common Security Mistakes</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Committing API keys or passwords to repositories</li>
                  <li>• Using weak or shared authentication</li>
                  <li>• Not signing commits or verifying signatures</li>
                  <li>• Ignoring security alerts and updates</li>
                  <li>• Over-privileged access and permissions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
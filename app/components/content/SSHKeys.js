import { Lock, Key, Shield, Terminal, Copy, Eye, EyeOff, CheckCircle, AlertTriangle, Download, Upload } from 'lucide-react';

export default function SSHKeys() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Lock className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">SSH Keys & Authentication</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            SSH keys provide a secure way to authenticate with Git hosting services like GitHub, GitLab, and Bitbucket. 
            They eliminate the need for passwords and provide stronger security.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Why Use SSH Keys?</h3>
              <ul className="text-green-700 space-y-2">
                <li>• More secure than passwords</li>
                <li>• No need to enter credentials repeatedly</li>
                <li>• Can be used across multiple services</li>
                <li>• Supports automated scripts and CI/CD</li>
                <li>• Can be easily revoked and rotated</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">How SSH Keys Work</h3>
              <p className="text-blue-700">
                SSH keys use public-key cryptography. You generate a key pair: a private key (kept secret) and a public key 
                (shared with services). The private key proves your identity without revealing the secret.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Generating SSH Keys</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Step 1: Generate Key Pair</h3>
              <p className="text-yellow-700 mb-4">
                Generate a new SSH key pair using the ssh-keygen command.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Basic key generation:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-keygen -t ed25519 -C "your_email@example.com"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">RSA key (if ed25519 not supported):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-keygen -t rsa -b 4096 -C "your_email@example.com"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">With custom filename:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-keygen -t ed25519 -f ~/.ssh/github_key -C "your_email@example.com"</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Step 2: Start SSH Agent</h3>
              <p className="text-blue-700 mb-4">
                The SSH agent manages your SSH keys and handles authentication.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Start the SSH agent:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">eval "$(ssh-agent -s)"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Add key to SSH agent:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-add ~/.ssh/id_ed25519</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">List loaded keys:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-add -l</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Step 3: Copy Public Key</h3>
              <p className="text-green-700 mb-4">
                Copy your public key to add it to your Git hosting service.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Display public key:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">cat ~/.ssh/id_ed25519.pub</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Copy to clipboard (macOS):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">{`pbcopy < ~/.ssh/id_ed25519.pub`}</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Copy to clipboard (Linux):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">{`xclip -sel clip < ~/.ssh/id_ed25519.pub`}</code>
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Adding SSH Keys to Services</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">GitHub</h3>
              <div className="space-y-3">
                <p className="text-purple-700">
                  1. Go to GitHub Settings → SSH and GPG keys
                </p>
                <p className="text-purple-700">
                  2. Click "New SSH key"
                </p>
                <p className="text-purple-700">
                  3. Give it a descriptive title
                </p>
                <p className="text-purple-700">
                  4. Paste your public key
                </p>
                <p className="text-purple-700">
                  5. Click "Add SSH key"
                </p>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">GitLab</h3>
              <div className="space-y-3">
                <p className="text-indigo-700">
                  1. Go to User Settings → SSH Keys
                </p>
                <p className="text-indigo-700">
                  2. Paste your public key
                </p>
                <p className="text-indigo-700">
                  3. Add a title (optional)
                </p>
                <p className="text-indigo-700">
                  4. Click "Add key"
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Bitbucket</h3>
              <div className="space-y-3">
                <p className="text-blue-700">
                  1. Go to Personal Settings → SSH Keys
                </p>
                <p className="text-blue-700">
                  2. Click "Add key"
                </p>
                <p className="text-blue-700">
                  3. Paste your public key
                </p>
                <p className="text-blue-700">
                  4. Add a label
                </p>
                <p className="text-blue-700">
                  5. Click "Add key"
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Testing SSH Connection</h2>
          
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Verify Your Setup</h3>
            <p className="text-green-700 mb-4">
              Test your SSH connection to ensure everything is working correctly.
            </p>
            <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Test GitHub connection:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh -T git@github.com</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Test GitLab connection:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh -T git@gitlab.com</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Test Bitbucket connection:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh -T git@bitbucket.org</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Verbose connection test:</p>
                  <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh -vT git@github.com</code>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">SSH Configuration</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">SSH Config File</h3>
              <p className="text-gray-700 mb-4">
                Create an SSH config file to manage multiple keys and hosts more easily.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-gray-500">
                <p className="text-sm font-semibold text-gray-800 mb-2">Create/edit SSH config:</p>
                <code className="text-xs bg-gray-100 p-2 rounded-sm block">nano ~/.ssh/config</code>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-gray-800 mb-2">Example configuration:</p>
                  <pre className="text-xs bg-gray-100 p-3 rounded-sm overflow-x-auto">
{`# GitHub
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519

# GitLab
Host gitlab.com
    HostName gitlab.com
    User git
    IdentityFile ~/.ssh/gitlab_key

# Bitbucket
Host bitbucket.org
    HostName bitbucket.org
    User git
    IdentityFile ~/.ssh/bitbucket_key`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Multiple SSH Keys</h3>
              <p className="text-blue-700 mb-4">
                Use different SSH keys for different services or projects.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Generate key for specific service:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-keygen -t ed25519 -f ~/.ssh/github_key -C "github@example.com"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Add to SSH agent:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">ssh-add ~/.ssh/github_key</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Use specific key for repository:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">GIT_SSH_COMMAND="ssh -i ~/.ssh/github_key" git clone git@github.com:user/repo.git</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Troubleshooting</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Common Issues</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-red-700">Permission Denied</h4>
                  <p className="text-red-600 text-sm">Check that your public key is correctly added to the service</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh -T git@github.com</code>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700">Key Not Found</h4>
                  <p className="text-red-600 text-sm">Ensure the SSH agent is running and your key is loaded</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh-add -l</code>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700">Wrong Key Used</h4>
                  <p className="text-red-600 text-sm">Check your SSH config file for correct key paths</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh -vT git@github.com</code>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Debugging Commands</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Check SSH agent status:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh-add -l</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Test connection with verbose output:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh -vT git@github.com</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Check SSH config:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ssh -T -F ~/.ssh/config git@github.com</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">List all SSH keys:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">ls -la ~/.ssh/</code>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">SSH Key Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Use ed25519 keys for better security and performance</li>
                  <li>• Protect your private key with a strong passphrase</li>
                  <li>• Use different keys for different services</li>
                  <li>• Regularly rotate your SSH keys</li>
                  <li>• Keep your public keys in version control</li>
                  <li>• Use SSH config files for complex setups</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Security Considerations</h3>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Never share your private key</li>
                  <li>• Use passphrases for additional security</li>
                  <li>• Store private keys securely</li>
                  <li>• Regularly audit your SSH keys</li>
                  <li>• Remove unused keys from services</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

    </div>
  );
}

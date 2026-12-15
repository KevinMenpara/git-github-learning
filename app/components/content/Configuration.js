import { Settings, User, Globe, Lock, FileText, Terminal, CheckCircle, AlertTriangle } from 'lucide-react';

export default function Configuration() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Settings className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Git Configuration</h1>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Git configuration allows you to customize how Git behaves on your system. Understanding configuration levels 
            and common settings is essential for efficient Git usage.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Configuration Levels</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-lg font-semibold text-red-800 mb-3">System Level</h3>
              <p className="text-red-700 text-sm mb-3">
                Applies to all users on the system. Stored in <code>/etc/gitconfig</code>
              </p>
              <div className="bg-white p-3 rounded-sm text-xs">
                <code>git config --system</code>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Global Level</h3>
              <p className="text-blue-700 text-sm mb-3">
                Applies to all repositories for the current user. Stored in <code>~/.gitconfig</code>
              </p>
              <div className="bg-white p-3 rounded-sm text-xs">
                <code>git config --global</code>
              </div>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Local Level</h3>
              <p className="text-green-700 text-sm mb-3">
                Applies only to the current repository. Stored in <code>.git/config</code>
              </p>
              <div className="bg-white p-3 rounded-sm text-xs">
                <code>git config --local</code>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Essential Configuration</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">User Identity</h3>
              <p className="text-yellow-700 mb-4">
                The most important configuration is setting your user name and email. This information is used in every commit.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-yellow-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set your name:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global user.name "Your Name"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set your email:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global user.email "your.email@example.com"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Verify your settings:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --list | grep user</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Default Editor</h3>
              <p className="text-blue-700 mb-4">
                Configure your preferred text editor for commit messages and interactive operations.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set VS Code as default:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.editor "code --wait"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set Vim as default:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.editor "vim"</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set Nano as default:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.editor "nano"</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Default Branch Name</h3>
              <p className="text-green-700 mb-4">
                Set the default branch name for new repositories (Git 2.28+).
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set main as default:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global init.defaultBranch main</code>
                  </div>
                  <p className="text-sm text-gray-700">
                    <code>main</code> is the default on GitHub, GitLab and Bitbucket. Use another name only if your team&apos;s
                    existing repositories follow a different convention.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Configuration</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Aliases</h3>
              <p className="text-purple-700 mb-4">
                Create shortcuts for commonly used Git commands to improve your workflow.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-purple-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Status shortcut:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global alias.st status</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Checkout shortcut:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global alias.co checkout</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Branch shortcut:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global alias.br branch</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Commit shortcut:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global alias.ci commit</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Complex alias example:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global alias.lg "log --oneline --graph --decorate"</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Line Ending Configuration</h3>
              <p className="text-indigo-700 mb-4">
                Configure how Git handles line endings across different operating systems.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-indigo-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Auto-convert line endings:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.autocrlf true</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Disable auto-conversion:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.autocrlf false</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Input mode (for Linux/Mac):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global core.autocrlf input</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Credential Storage</h3>
              <p className="text-red-700 mb-4">
                Configure how Git stores your credentials to avoid entering passwords repeatedly.
              </p>
              <div className="bg-white p-4 rounded-sm border-l-4 border-red-500">
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Store credentials in memory:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global credential.helper cache</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Store credentials permanently:</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global credential.helper store</code>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Set cache timeout (in seconds):</p>
                    <code className="text-xs bg-gray-100 p-2 rounded-sm block">git config --global credential.helper 'cache --timeout=3600'</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Configuration Management</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Viewing Configuration</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">List all configuration:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config --list</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">List specific setting:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config user.name</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Show configuration file location:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config --list --show-origin</code>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Editing Configuration</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Edit global config file:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config --global --edit</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Edit local config file:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config --local --edit</code>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Remove a setting:</p>
                  <code className="text-xs bg-white p-2 rounded-sm block">git config --global --unset user.name</code>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Common Configuration Scenarios</h2>
          
          <div className="space-y-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Development Environment Setup</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-blue-500">
                <div className="space-y-2 text-sm">
                  <p><strong>1.</strong> Set user identity</p>
                  <p><strong>2.</strong> Configure default editor</p>
                  <p><strong>3.</strong> Set default branch name</p>
                  <p><strong>4.</strong> Configure line endings</p>
                  <p><strong>5.</strong> Set up credential storage</p>
                  <p><strong>6.</strong> Create useful aliases</p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Team Project Setup</h3>
              <div className="bg-white p-4 rounded-sm border-l-4 border-green-500">
                <div className="space-y-2 text-sm">
                  <p><strong>1.</strong> Configure commit message template</p>
                  <p><strong>2.</strong> Set up signing keys (if required)</p>
                  <p><strong>3.</strong> Configure merge tools</p>
                  <p><strong>4.</strong> Set up hooks (if needed)</p>
                  <p><strong>5.</strong> Configure ignore patterns</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Configuration Best Practices</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Use global configuration for personal settings</li>
                  <li>• Use local configuration for project-specific settings</li>
                  <li>• Keep sensitive information out of configuration files</li>
                  <li>• Document team-specific configurations</li>
                  <li>• Use aliases to improve workflow efficiency</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Quick Configuration Checklist</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-green-700 font-semibold">Essential Settings:</p>
                    <ul className="text-green-600 space-y-1">
                      <li>✓ User name and email</li>
                      <li>✓ Default editor</li>
                      <li>✓ Default branch name</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-green-700 font-semibold">Optional Settings:</p>
                    <ul className="text-green-600 space-y-1">
                      <li>✓ Credential storage</li>
                      <li>✓ Line ending configuration</li>
                      <li>✓ Useful aliases</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
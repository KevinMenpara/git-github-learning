'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Introduction from './components/content/Introduction';
import WhatIs from './components/content/WhatIs';
import VersionControlBasics from './components/content/VersionControlBasics';
import GitPhilosophy from './components/content/GitPhilosophy';
import Setup from './components/content/Setup';
import Configuration from './components/content/Configuration';
import SSHKeys from './components/content/SSHKeys';

import LocalWorkflow from './components/content/LocalWorkflow';
import StagingArea from './components/content/StagingArea';
import Commits from './components/content/Commits';
import GitHistory from './components/content/History';
import Diff from './components/content/Diff';
import Branching from './components/content/Branching';
import MergeStrategies from './components/content/MergeStrategies';
import ConflictResolution from './components/content/ConflictResolution';
import BranchManagement from './components/content/BranchManagement';
import Rebasing from './components/content/Rebasing';
import Stashing from './components/content/Stashing';
import Tags from './components/content/Tags';
import CherryPicking from './components/content/CherryPicking';
import Bisect from './components/content/Bisect';
import Reflog from './components/content/Reflog';
import Undoing from './components/content/Undoing';
import ResetVsRevert from './components/content/ResetVsRevert';
import RecoveryTechniques from './components/content/RecoveryTechniques';
import Cleanup from './components/content/Cleanup';
import Remotes from './components/content/Remotes';

import CollaborationWorkflows from './components/content/CollaborationWorkflows';
import GitHubFlow from './components/content/GitHubFlow';
import PullRequests from './components/content/PullRequests';
import CodeReview from './components/content/CodeReview';
import GitHubActions from './components/content/GitHubActions';
import GitHubPages from './components/content/GitHubPages';
import GitHubCLI from './components/content/GitHubCLI';
import ProtectedBranches from './components/content/ProtectedBranches';
import Environments from './components/content/Environments';
import Packages from './components/content/Packages';
import Codespaces from './components/content/Codespaces';
import Copilot from './components/content/Copilot';
import Submodules from './components/content/Submodules';
import Worktrees from './components/content/Worktrees';
import Hooks from './components/content/Hooks';
import GitInternals from './components/content/GitInternals';
import PerformanceOptimization from './components/content/PerformanceOptimization';
import GitLFS from './components/content/GitLFS';
import SecurityBestPractices from './components/content/SecurityBestPractices';
import Troubleshooting from './components/content/Troubleshooting';
import Exercises from './components/content/Exercises';
import { Menu } from 'lucide-react';

const contentComponents = {
  intro: Introduction,
  'what-is': WhatIs,
  'version-control-basics': VersionControlBasics,
  'git-philosophy': GitPhilosophy,
  setup: Setup,
  configuration: Configuration,
  'ssh-keys': SSHKeys,
  'local-workflow': LocalWorkflow,
  'staging-area': StagingArea,
  commits: Commits,
  history: GitHistory,
  diff: Diff,
  branching: Branching,
  'merge-strategies': MergeStrategies,
  'conflict-resolution': ConflictResolution,
  'branch-management': BranchManagement,
  rebasing: Rebasing,
  stashing: Stashing,
  tags: Tags,
  'cherry-picking': CherryPicking,
  bisect: Bisect,
  reflog: Reflog,
  undoing: Undoing,
  'reset-vs-revert': ResetVsRevert,
  'recovery-techniques': RecoveryTechniques,
  cleanup: Cleanup,
  remotes: Remotes,
  'collaboration-workflows': CollaborationWorkflows,
  'github-flow': GitHubFlow,
  'pull-requests': PullRequests,
  'code-review': CodeReview,
  'github-actions': GitHubActions,
  'github-pages': GitHubPages,
  'github-cli': GitHubCLI,
  'protected-branches': ProtectedBranches,
  environments: Environments,
  packages: Packages,
  codespaces: Codespaces,
  copilot: Copilot,
  submodules: Submodules,
  worktrees: Worktrees,
  hooks: Hooks,
  'git-internals': GitInternals,
  'performance-optimization': PerformanceOptimization,
  'git-lfs': GitLFS,
  'security-best-practices': SecurityBestPractices,
  troubleshooting: Troubleshooting,
  exercises: Exercises,
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ActiveComponent = contentComponents[activeSection];

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false); // Close mobile menu on selection
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden fixed inset-0 bg-black bg-opacity-50 z-20`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative h-full transition-transform duration-300 ease-in-out z-30`}>
        <Sidebar activeSection={activeSection} setActiveSection={handleSectionChange} />
      </div>

      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="md:hidden flex justify-between items-center mb-6 bg-white rounded-lg p-4 shadow-sm">
            <h1 className="text-lg font-bold text-gray-800">Git & GitHub Path</h1>
            <button onClick={() => setMobileMenuOpen(true)} className="text-gray-600 hover:text-gray-800 transition-colors">
                <Menu size={24} />
            </button>
        </header>
        <div className="content-section">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </main>
    </div>
  );
}
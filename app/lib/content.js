import Introduction from '../components/content/Introduction';
import WhatIs from '../components/content/WhatIs';
import VersionControlBasics from '../components/content/VersionControlBasics';
import GitPhilosophy from '../components/content/GitPhilosophy';
import Setup from '../components/content/Setup';
import Configuration from '../components/content/Configuration';
import SSHKeys from '../components/content/SSHKeys';
import LocalWorkflow from '../components/content/LocalWorkflow';
import StagingArea from '../components/content/StagingArea';
import Commits from '../components/content/Commits';
import GitHistory from '../components/content/History';
import Diff from '../components/content/Diff';
import Branching from '../components/content/Branching';
import MergeStrategies from '../components/content/MergeStrategies';
import ConflictResolution from '../components/content/ConflictResolution';
import BranchManagement from '../components/content/BranchManagement';
import Rebasing from '../components/content/Rebasing';
import Stashing from '../components/content/Stashing';
import Tags from '../components/content/Tags';
import CherryPicking from '../components/content/CherryPicking';
import Bisect from '../components/content/Bisect';
import Reflog from '../components/content/Reflog';
import Undoing from '../components/content/Undoing';
import ResetVsRevert from '../components/content/ResetVsRevert';
import RecoveryTechniques from '../components/content/RecoveryTechniques';
import Cleanup from '../components/content/Cleanup';
import Remotes from '../components/content/Remotes';
import CollaborationWorkflows from '../components/content/CollaborationWorkflows';
import GitHubFlow from '../components/content/GitHubFlow';
import PullRequests from '../components/content/PullRequests';
import CodeReview from '../components/content/CodeReview';
import GitHubActions from '../components/content/GitHubActions';
import GitHubPages from '../components/content/GitHubPages';
import GitHubCLI from '../components/content/GitHubCLI';
import ProtectedBranches from '../components/content/ProtectedBranches';
import Environments from '../components/content/Environments';
import Packages from '../components/content/Packages';
import Codespaces from '../components/content/Codespaces';
import Copilot from '../components/content/Copilot';
import Submodules from '../components/content/Submodules';
import Worktrees from '../components/content/Worktrees';
import Hooks from '../components/content/Hooks';
import GitInternals from '../components/content/GitInternals';
import PerformanceOptimization from '../components/content/PerformanceOptimization';
import GitLFS from '../components/content/GitLFS';
import SecurityBestPractices from '../components/content/SecurityBestPractices';
import Troubleshooting from '../components/content/Troubleshooting';
import Exercises from '../components/content/Exercises';
import CheatSheet from '../components/content/CheatSheet';

/** Topic id → its content component. */
export const contentComponents = {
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
  'cheat-sheet': CheatSheet,
};

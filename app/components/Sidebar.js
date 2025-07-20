import { GitBranch, GitCommit, GitMerge, GitPullRequest, Layers, Book, ShieldQuestion, Code, ToyBrick, LifeBuoy, Swords, Search, GitCompare, GitFork, GitGraph, GitPullRequestClosed, GitPullRequestDraft, GitRepository, History, Settings, Users, Globe, Lock, Unlock, Eye, EyeOff, Download, Upload, RefreshCw, RotateCcw, Zap, Filter, List, Grid, Calendar, Tag, Star, Heart, MessageCircle, AlertTriangle, CheckCircle, XCircle, Info, HelpCircle, ExternalLink, Copy, Share2, DownloadCloud, UploadCloud, Database, Server, Monitor, Smartphone, Tablet, Laptop, Desktop, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog, Sun, Moon, Star as StarIcon, Terminal, Package, Bot, ToggleLeft, GitBranch as GitFlow } from 'lucide-react';

const navItems = [
    { phase: 'Phase 1: Foundations', items: [
        { id: 'intro', label: 'Introduction', icon: Book },
        { id: 'what-is', label: 'What are Git & GitHub?', icon: ShieldQuestion },
        { id: 'version-control-basics', label: 'Version Control Basics', icon: History },
        { id: 'git-philosophy', label: 'Git Philosophy & Design', icon: Heart },
    ]},
    { phase: 'Phase 2: Setup & Configuration', items: [
        { id: 'setup', label: 'Initial Setup', icon: ToyBrick },
        { id: 'configuration', label: 'Git Configuration', icon: Settings },
        { id: 'ssh-keys', label: 'SSH Keys & Authentication', icon: Lock },
    ]},
    { phase: 'Phase 3: Core Git Operations', items: [
        { id: 'local-workflow', label: 'The Local Workflow', icon: GitCommit },
        { id: 'staging-area', label: 'Staging Area Deep Dive', icon: Layers },
        { id: 'commits', label: 'Commits & Commit Messages', icon: MessageCircle },
        { id: 'history', label: 'Viewing History', icon: History },
        { id: 'diff', label: 'Diffs & Patches', icon: GitCompare },
    ]},
    { phase: 'Phase 4: Branching & Merging', items: [
        { id: 'branching', label: 'Branching & Merging', icon: GitBranch },
        { id: 'merge-strategies', label: 'Merge Strategies', icon: GitMerge },
        { id: 'conflict-resolution', label: 'Conflict Resolution', icon: AlertTriangle },
        { id: 'branch-management', label: 'Branch Management', icon: GitGraph },
    ]},
    { phase: 'Phase 5: Advanced Git Features', items: [
        { id: 'rebasing', label: 'Rebasing', icon: GitMerge },
        { id: 'stashing', label: 'Stashing', icon: Code },
        { id: 'tags', label: 'Tags & Annotations', icon: Tag },
        { id: 'cherry-picking', label: 'Cherry Picking', icon: Star },
        { id: 'bisect', label: 'Git Bisect', icon: Search },
        { id: 'reflog', label: 'Reflog & Recovery', icon: RotateCcw },
    ]},
    { phase: 'Phase 6: Undoing & Recovery', items: [
        { id: 'undoing', label: 'Undoing Things', icon: LifeBuoy },
        { id: 'reset-vs-revert', label: 'Reset vs Revert', icon: RefreshCw },
        { id: 'recovery-techniques', label: 'Recovery Techniques', icon: RotateCcw },
        { id: 'cleanup', label: 'Repository Cleanup', icon: Zap },
    ]},
    { phase: 'Phase 7: Collaboration & Remotes', items: [
        { id: 'remotes', label: 'Working with Remotes', icon: Layers },
        { id: 'collaboration-workflows', label: 'Collaboration Workflows', icon: Users },
    ]},
    { phase: 'Phase 8: GitHub Platform', items: [
        { id: 'github-flow', label: 'The GitHub Flow', icon: GitPullRequest },
        { id: 'pull-requests', label: 'Pull Requests Deep Dive', icon: GitPullRequest },
        { id: 'code-review', label: 'Code Review Process', icon: Eye },
        { id: 'github-actions', label: 'GitHub Actions', icon: Zap },
        { id: 'github-pages', label: 'GitHub Pages', icon: Globe },
        { id: 'github-cli', label: 'GitHub CLI', icon: Terminal },
    ]},
    { phase: 'Phase 9: Advanced GitHub Features', items: [
        { id: 'protected-branches', label: 'Protected Branches', icon: ShieldQuestion },
        { id: 'environments', label: 'Environments & Secrets', icon: Lock },
        { id: 'packages', label: 'GitHub Packages', icon: Package },
        { id: 'codespaces', label: 'GitHub Codespaces', icon: Monitor },
        { id: 'copilot', label: 'GitHub Copilot', icon: Bot },
    ]},
    { phase: 'Phase 10: Git Submodules & Worktrees', items: [
        { id: 'submodules', label: 'Git Submodules', icon: GitFork },
        { id: 'worktrees', label: 'Git Worktrees', icon: GitBranch },
    ]},
    { phase: 'Phase 11: Git Hooks & Automation', items: [
        { id: 'hooks', label: 'Git Hooks', icon: Zap },
    ]},
    { phase: 'Phase 12: Git Internals', items: [
        { id: 'git-internals', label: 'Git Internals', icon: Database },
    ]},
    { phase: 'Phase 13: Performance & Optimization', items: [
        { id: 'performance-optimization', label: 'Performance Optimization', icon: Zap },
        { id: 'git-lfs', label: 'Git LFS', icon: UploadCloud },
    ]},
    { phase: 'Phase 14: Security & Best Practices', items: [
        { id: 'security-best-practices', label: 'Security Best Practices', icon: ShieldQuestion },
    ]},
    { phase: 'Phase 15: Troubleshooting', items: [
        { id: 'troubleshooting', label: 'Troubleshooting', icon: AlertTriangle },
    ]},
    { phase: 'Phase 16: Hands-on Practice', items: [
        { id: 'exercises', label: 'Hands-on Exercises', icon: Swords },
    ]},
];

export default function Sidebar({ activeSection, setActiveSection }) {
  return (
    <aside className="w-64 bg-white h-full p-6 border-r border-gray-200 overflow-y-auto shadow-lg">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Git & GitHub Path</h1>
        <p className="text-sm text-gray-600">Master version control step by step</p>
      </div>
      <nav>
        {navItems.map(phaseItem => (
          <div key={phaseItem.phase} className="phase-section">
            <span className="phase-title">{phaseItem.phase}</span>
            {phaseItem.items.map(item => (
              <div key={item.id} className="nav-item">
                <a
                  className={`sidebar-link flex items-center ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(item.id)}
                >
                  <item.icon className="mr-3" size={18} />
                  {item.label}
                </a>
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
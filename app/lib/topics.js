import { List, AlertTriangle, Book, Bot, Code, Database, Eye, GitBranch, GitCommit, GitCompare, GitFork, GitGraph, GitMerge, GitPullRequest, Globe, Heart, History, Layers, LifeBuoy, Lock, MessageCircle, Monitor, Package, RefreshCw, RotateCcw, Search, Settings, ShieldQuestion, Star, Swords, Tag, Terminal, ToyBrick, UploadCloud, Users, Zap } from 'lucide-react';

/** The learning path: phases in order, each with its topics. `id` is the URL slug. */
export const navItems = [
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
    { phase: 'Reference', items: [
        { id: 'cheat-sheet', label: 'Command Cheat Sheet', icon: List },
    ]},
];

/** Every topic in reading order. */
export const topics = navItems.flatMap((phase) =>
  phase.items.map((item) => ({ ...item, phase: phase.phase }))
);

export const topicById = (id) => topics.find((t) => t.id === id);

/** Topic before and after the given one, for the pager. */
export function neighbours(id) {
  const i = topics.findIndex((t) => t.id === id);
  return { prev: topics[i - 1] ?? null, next: topics[i + 1] ?? null };
}

/** URL path for a topic. The introduction lives at the site root. */
export const topicHref = (id) => (id === 'intro' ? '/' : `/${id}/`);

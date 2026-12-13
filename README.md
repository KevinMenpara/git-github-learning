# Git & GitHub Path

A free, step-by-step guide to Git and GitHub: **48 topics in 16 phases**, plus a searchable command cheat sheet, from your first commit to rebasing, bisect, GitHub Actions and Git internals. Each topic has its own page, with commands you can copy and links to the previous and next topic.

**Read it:** https://kevinmenpara.github.io/git-github-learning/

## What's inside

| Phases | Topics |
| --- | --- |
| 1–3 | Foundations, setup and SSH keys, the local workflow, staging, commits, history and diffs |
| 4–6 | Branching and merge strategies, conflicts, rebasing, stashing, tags, cherry-picking, bisect, reflog, undoing and recovery |
| 7–9 | Remotes, collaboration workflows, the GitHub flow, pull requests, code review, Actions, Pages, CLI, protected branches, environments, packages, Codespaces, Copilot |
| 10–16 | Submodules and worktrees, hooks, Git internals, performance and LFS, security, troubleshooting, hands-on exercises |
| Reference | Searchable command cheat sheet with one-click copy |

## Development

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Built with Next.js (static export), React and Tailwind CSS. Topics are listed in `app/lib/topics.js` (order and URL slugs) and their content lives in `app/components/content/`. To add a topic, create its component, register it in `app/lib/content.js`, and add it to a phase in `app/lib/topics.js`.

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**.

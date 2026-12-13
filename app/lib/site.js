/** Public address of the site; the deploy workflow sets NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kevinmenpara.github.io/git-github-learning').replace(/\/$/, '');

export const siteName = 'Git & GitHub Path';
export const siteDescription =
  'A free, step-by-step guide to Git and GitHub: 48 topics in 16 phases, from your first commit to rebasing, bisect, Actions and Git internals, plus a command cheat sheet.';

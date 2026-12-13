'use client';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const commands = [
    { cmd: "git init", desc: "Initialize a new local Git repository." },
    { cmd: "git clone [url]", desc: "Create a local copy of a remote repository." },
    { cmd: "git status", desc: "Check the status of files in the working directory and staging area." },
    { cmd: "git add [file]", desc: "Add a file's changes to the staging area. Use `.` to add all changes." },
    { cmd: "git commit -m \"[message]\"", desc: "Commit the staged changes with a descriptive message." },
    { cmd: "git log --oneline --graph", desc: "View the commit history as a compact graph." },
    { cmd: "git diff", desc: "Show unstaged changes. Add `--staged` to see what will be committed." },
    { cmd: "git branch", desc: "List, create, or delete branches." },
    { cmd: "git switch [branch]", desc: "Switch to another branch. Use `-c` to create it first." },
    { cmd: "git checkout [branch]", desc: "Older way to switch branches. Use `-b` to create and switch." },
    { cmd: "git merge [branch]", desc: "Merge a branch's changes into the current branch." },
    { cmd: "git rebase [branch]", desc: "Replay your commits on top of another branch for a linear history." },
    { cmd: "git fetch [remote]", desc: "Download changes from a remote without merging them." },
    { cmd: "git pull [remote] [branch]", desc: "Fetch and merge changes from a remote repository." },
    { cmd: "git push [remote] [branch]", desc: "Push local branch commits to a remote repository." },
    { cmd: "git restore [file]", desc: "Undo changes in the working directory (discards them). Add `--staged` to unstage instead." },
    { cmd: "git reset [file]", desc: "Unstage a file (undo `git add`) while keeping its changes in the working directory." },
    { cmd: "git revert [commit]", desc: "Create a new commit that undoes the changes of a specified commit." },
    { cmd: "git stash", desc: "Temporarily save modified, tracked files to switch branches cleanly." },
    { cmd: "git stash pop", desc: "Re-apply the most recently stashed changes." },
    { cmd: "git reflog", desc: "See every position HEAD has been at; use it to recover lost commits." },
];

export default function CheatSheet() {
    const [searchTerm, setSearchTerm] = useState('');
    const [copied, setCopied] = useState(null);
    const q = searchTerm.trim().toLowerCase();
    const filteredCommands = commands.filter(c =>
        c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)
    );

    async function copy(cmd) {
        try {
            await navigator.clipboard.writeText(cmd);
            setCopied(cmd);
            setTimeout(() => setCopied(null), 2000);
        } catch {
            // Clipboard blocked: the command is still selectable.
        }
    }

    return (
        <>
            <h2 className="text-3xl font-bold mb-4">Command Cheat Sheet</h2>
            <p className="mb-6">A quick reference for the most common Git commands. Search to filter, and click a command to copy it.</p>
            <label htmlFor="cheat-search" className="block text-sm font-semibold text-gray-700 mb-2">Search commands</label>
            <input
                id="cheat-search"
                type="search"
                placeholder="e.g. branch, undo, remote"
                className="w-full p-2 border border-gray-300 rounded-md mb-6"
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {filteredCommands.length === 0 ? (
                <p className="text-gray-600">No commands match &ldquo;{searchTerm}&rdquo;.</p>
            ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                    {filteredCommands.map(c => (
                        <li key={c.cmd} className="bg-white p-4 rounded-lg border">
                            <button
                                type="button"
                                onClick={() => copy(c.cmd)}
                                className="group flex w-full items-center justify-between gap-2 text-left font-mono text-base font-semibold text-gray-900"
                                aria-label={`Copy ${c.cmd}`}
                            >
                                <span className="break-all">{c.cmd}</span>
                                {copied === c.cmd
                                    ? <Check size={16} className="shrink-0 text-green-700" aria-hidden="true" />
                                    : <Copy size={16} className="shrink-0 text-gray-400 group-hover:text-gray-700" aria-hidden="true" />}
                            </button>
                            <p className="mt-1 mb-0 text-sm">{c.desc}</p>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

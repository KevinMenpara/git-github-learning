'use client';
import { useState } from 'react';
const commands = [
    { cmd: "git init", desc: "Initialize a new local Git repository." },
    { cmd: "git clone [url]", desc: "Create a local copy of a remote repository." },
    { cmd: "git status", desc: "Check the status of files in the working directory and staging area." },
    { cmd: "git add [file]", desc: "Add a file's changes to the staging area. Use `.` to add all changes." },
    { cmd: "git commit -m \"[message]\"", desc: "Commit the staged changes with a descriptive message." },
    { cmd: "git log", desc: "View the commit history." },
    { cmd: "git branch", desc: "List, create, or delete branches." },
    { cmd: "git checkout [branch]", desc: "Switch to a different branch. Use `-b` to create and switch." },
    { cmd: "git merge [branch]", desc: "Merge a branch's changes into the current branch." },
    { cmd: "git push [remote] [branch]", desc: "Push local branch commits to a remote repository." },
    { cmd: "git pull [remote] [branch]", desc: "Fetch and merge changes from a remote repository." },
    { cmd: "git reset [file]", desc: "Unstage a file while retaining changes in the working directory." },
    { cmd: "git revert [commit]", desc: "Create a new commit that undoes the changes of a specified commit." },
    { cmd: "git stash", desc: "Temporarily save modified, tracked files to switch branches cleanly." }
];
export default function CheatSheet() {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredCommands = commands.filter(c => 
        c.cmd.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.desc.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <>
            <h2 className="text-3xl font-bold mb-4">Command Cheat Sheet</h2>
            <p className="mb-6">A quick reference for the most common Git commands. Use the search bar to filter.</p>
            <input 
                type="text" 
                placeholder="Search for a command..." 
                className="w-full p-2 border border-gray-300 rounded-md mb-6"
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="space-y-4">
                {filteredCommands.map(c => (
                    <div key={c.cmd}>
                        <h3 className="font-mono text-lg font-semibold">{c.cmd}</h3>
                        <p className="text-sm">{c.desc}</p>
                    </div>
                ))}
            </div>
        </>
    );
}
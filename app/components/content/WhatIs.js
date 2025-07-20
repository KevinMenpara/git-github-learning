import { GitBranch, Github } from 'lucide-react';

export default function WhatIs() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">What are Git & GitHub?</h2>
      <p className="mb-4">To build robust software, especially in a team, you need a way to track changes, experiment with new features without breaking existing code, and collaborate seamlessly. This is where version control comes in, and Git is the world's most popular version control system.</p>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-xl font-bold mb-2 flex items-center">
            <GitBranch className="mr-3 text-primary" /> Git: The Local Library
          </h3>
          <p>Git is a <strong className="font-semibold">distributed version control system</strong>. Think of it as a series of snapshots of your project. You work on your files locally, and when you reach a good stopping point, you "commit" your changes, creating a permanent snapshot. Since it's distributed, every developer has a full copy of the project's history on their machine, making it incredibly fast and flexible.</p>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-xl font-bold mb-2 flex items-center">
            <Github className="mr-3 text-secondary-foreground" /> GitHub: The Public Library
          </h3>
          <p>GitHub is a <strong className="font-semibold">hosting service for Git repositories</strong>. If Git is the tool that tracks your changes, GitHub is the place where you store your projects and collaborate with others. It adds a powerful web interface on top of Git, enabling features like pull requests for code review, issue tracking, project management, and much more.</p>
        </div>
      </div>
    </>
  );
}
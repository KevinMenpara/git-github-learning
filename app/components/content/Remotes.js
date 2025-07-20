import CodeBlock from '../ui/CodeBlock';

export default function Remotes() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Working with Remotes</h2>
      <p className="mb-6">So far, everything has been on your local machine. To collaborate or back up your code, you need to connect your local repository to a remote one, like those hosted on GitHub. This allows you to push your changes to the remote and pull down changes from others.</p>
      <h3 className="text-xl font-semibold mb-2">Key Remote Commands</h3>
      <p className="mb-1"><strong className="font-semibold">Clone an existing repository from GitHub:</strong> This is the most common way to start working on a project. It downloads the entire repository and its history.</p>
      <CodeBlock>git clone https://github.com/user/repository.git</CodeBlock>
      <p className="mt-4 mb-1"><strong className="font-semibold">List your remote connections:</strong></p>
      <CodeBlock>git remote -v</CodeBlock>
      <p className="mt-4 mb-1"><strong className="font-semibold">Add a remote to a local repository:</strong> If you initialized a repo locally (with <code>git init</code>), you need to tell it where the remote is.</p>
      <CodeBlock>git remote add origin https://github.com/user/repository.git</CodeBlock>
      <p className="mt-4 mb-1"><strong className="font-semibold">Push your changes to the remote:</strong> Uploads your committed changes.</p>
      <CodeBlock># Push the current branch to the remote named 'origin'
git push origin main</CodeBlock>
      <p className="mt-4 mb-1"><strong className="font-semibold">Fetch changes from the remote:</strong> Downloads changes from the remote but does <span className="font-semibold">not</span> merge them into your local branch. This is useful for seeing what others have done.</p>
      <CodeBlock>git fetch origin</CodeBlock>
      <p className="mt-4 mb-1"><strong className="font-semibold">Pull changes from the remote:</strong> This is a combination of <code>git fetch</code> and <code>git merge</code>. It downloads and merges the remote changes into your current local branch.</p>
      <CodeBlock>git pull origin main</CodeBlock>
    </>
  );
} 
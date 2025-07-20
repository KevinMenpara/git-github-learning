import CodeBlock from '../ui/CodeBlock';

export default function LocalWorkflow() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">The Local Workflow</h2>
      <p className="mb-6">This is the fundamental cycle of working with Git on your local machine. It involves initializing a repository and then cycling through modifying files, staging them, and committing them to your project's history. Understanding this flow is key to everything else in Git.</p>
      
      <div className="border rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4">Visualizing the Flow: Workspace → Staging → Repository</h3>
        <div className="flex flex-col md:flex-row items-center justify-around space-y-4 md:space-y-0 md:space-x-4 text-center">
            <div className="p-4 rounded-lg bg-gray-100 w-full md:w-1/3">
                <h4 className="font-bold">1. Working Directory</h4>
                <p className="text-sm">Your project files, as they exist on your computer's filesystem.</p>
            </div>
            <div className="text-2xl font-mono text-blue-600">→ git add →</div>
             <div className="p-4 rounded-lg bg-yellow-100 w-full md:w-1/3">
                <h4 className="font-bold">2. Staging Area (Index)</h4>
                <p className="text-sm">A "waiting room" for changes you want to include in your next commit.</p>
            </div>
            <div className="text-2xl font-mono text-green-600">→ git commit →</div>
             <div className="p-4 rounded-lg bg-green-100 w-full md:w-1/3">
                <h4 className="font-bold">3. Local Repository (.git)</h4>
                <p className="text-sm">The permanent history of your project, containing all your commits.</p>
            </div>
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-2">Key Commands</h3>
      <p className="mb-1"><strong className="font-semibold">Initialize a new repository:</strong></p>
      <CodeBlock>git init</CodeBlock>
      
      <p className="mt-4 mb-1"><strong className="font-semibold">Check the status of your changes:</strong></p>
      <CodeBlock>git status</CodeBlock>

      <p className="mt-4 mb-1"><strong className="font-semibold">Add files to the staging area:</strong></p>
      <CodeBlock>{`# Add a specific file
git add filename.txt

# Add all changed files
git add .`}</CodeBlock>
      
      <p className="mt-4 mb-1"><strong className="font-semibold">Commit your staged changes:</strong></p>
      <CodeBlock>{`git commit -m "A short, descriptive message about the changes"`}</CodeBlock>

      <p className="mt-4 mb-1"><strong className="font-semibold">View the commit history:</strong></p>
      <CodeBlock>{`git log

# For a more concise log
git log --oneline --graph`}</CodeBlock>
    </>
  );
}

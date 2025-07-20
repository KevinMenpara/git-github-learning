import CodeBlock from '../ui/CodeBlock';
import BranchingChart from '../interactive/BranchingChart';

export default function Branching() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Branching & Merging</h2>
      <p className="mb-6">Branches are one of Git's most powerful features. They allow you to create an independent line of development to work on a new feature or fix a bug without affecting the main codebase (often called the `main` or `master` branch). Once your work is complete, you can merge it back into the main branch.</p>
      
      <div className="border rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4">Interactive Branching Visualization</h3>
        <p className="text-sm text-gray-600 mb-4">Use the buttons below to see how branches are created and merged. Each point on the chart represents a commit.</p>
        <BranchingChart />
      </div>

      <h3 className="text-xl font-semibold mb-2">Key Branching Commands</h3>
      <p className="mb-1"><strong className="font-semibold">List all branches:</strong></p>
      <CodeBlock>git branch</CodeBlock>

      <p className="mt-4 mb-1"><strong className="font-semibold">Create a new branch:</strong></p>
      <CodeBlock>git branch new-feature</CodeBlock>

      <p className="mt-4 mb-1"><strong className="font-semibold">Switch to a different branch:</strong></p>
      <CodeBlock>git checkout new-feature</CodeBlock>
      
      <p className="mt-4 mb-1"><strong className="font-semibold">Create and switch to a new branch in one command:</strong></p>
      <CodeBlock>git checkout -b another-new-feature</CodeBlock>

      <p className="mt-4 mb-1"><strong className="font-semibold">Merge a branch into your current branch:</strong></p>
       <CodeBlock>{`# First, switch to the branch you want to merge INTO
git checkout main

# Then, merge the other branch
git merge new-feature`}</CodeBlock>

       <p className="mt-4 mb-1"><strong className="font-semibold">Delete a branch after it has been merged:</strong></p>
      <CodeBlock>git branch -d new-feature</CodeBlock>
    </>
  );
}

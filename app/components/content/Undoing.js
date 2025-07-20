import CodeBlock from '../ui/CodeBlock';
export default function Undoing() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Undoing Things</h2>
      <p className="mb-6">Mistakes happen. One of Git's greatest strengths is the ability to easily undo changes at any stage of the workflow. Knowing the right command for the job can save you a lot of headaches.</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold text-lg mb-2">Unstaging a File</h3>
          <p className="mb-2 text-sm">You used <code>git add</code> but want to pull the file out of the staging area.</p>
          <CodeBlock>git reset HEAD filename.txt</CodeBlock>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold text-lg mb-2">Amending the Last Commit</h3>
          <p className="mb-2 text-sm">You made a typo in your last commit message, or forgot to add a file.</p>
          <CodeBlock>{`# Change the commit message
git commit --amend -m "A new, correct message"

# Add a file and amend
git add forgotten-file.txt
git commit --amend --no-edit`}</CodeBlock>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold text-lg mb-2">Reverting a Commit (Safe)</h3>
          <p className="mb-2 text-sm">You want to undo a previous commit that has already been shared. This creates a <span className="font-semibold">new commit</span> that reverses the changes of a specified commit.</p>
          <CodeBlock>{`git revert <commit-hash>`}</CodeBlock>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold text-lg mb-2">Resetting to a Commit (Dangerous)</h3>
          <p className="mb-2 text-sm">You want to completely remove commits from your local history. <strong className="text-red-600">Never do this on shared branches!</strong></p>
          <CodeBlock>{`# Moves HEAD back, keeps changes in working directory
git reset <commit-hash>

# Moves HEAD back, DESTROYS all changes since
git reset --hard <commit-hash>`}</CodeBlock>
        </div>
      </div>
    </>
  );
}

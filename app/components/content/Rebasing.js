import CodeBlock from '../ui/CodeBlock';
export default function Rebasing() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Rebasing: Rewriting History</h2>
      <p className="mb-6">Rebasing is an alternative to merging for integrating changes from one branch to another. Instead of creating a merge commit, <code>git rebase</code> re-plays your commits on top of another branch, resulting in a cleaner, linear history. <strong className="text-red-600">Use with caution: never rebase a branch that is shared with others.</strong></p>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-xl font-bold mb-2">Merge</h3>
            <p className="mb-4">Creates a new "merge commit" that ties the two histories together. Preserves the exact history of what happened. Good for <code>main</code> branches.</p>
            <div className="font-mono text-sm"><p>A---B---C---M  &lt;-- main</p><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \ /</p><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;D---E    &lt;-- feature</p></div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-xl font-bold mb-2">Rebase</h3>
            <p className="mb-4">Takes your commits and applies them one-by-one on top of the target branch. Creates a straight-line history. Good for feature branches before merging.</p>
            <div className="font-mono text-sm"><p>A---B---C---D'---E' &lt;-- feature (now based on main)</p></div>
        </div>
      </div>
      <h3 className="text-xl font-semibold mt-8 mb-2">How to Rebase</h3>
      <p className="mb-4">Let's say you want to update your <code>feature</code> branch with the latest changes from <code>main</code>.</p>
      <CodeBlock>{`# Switch to your feature branch
git checkout feature

# Rebase it onto main
git rebase main`}</CodeBlock>
      <p className="mt-4">You may have to resolve conflicts, just like with a merge. After resolving, use <code>git rebase --continue</code>.</p>
    </>
  );
}
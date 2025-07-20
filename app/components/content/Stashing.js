import CodeBlock from '../ui/CodeBlock';
export default function Stashing() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Stashing: Saving Your Work in Progress</h2>
      <p className="mb-6">Sometimes you need to quickly switch branches, but you're in the middle of changes that aren't ready to be committed. <code>git stash</code> to the rescue! It temporarily shelves your uncommitted changes (both staged and unstaged), letting you get back to a clean working directory.</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border"><h3 className="font-semibold text-lg mb-2">Stash Your Changes</h3><p className="mb-2 text-sm">Save your current modifications to a new stash.</p><CodeBlock>git stash</CodeBlock></div>
        <div className="bg-white p-6 rounded-lg border"><h3 className="font-semibold text-lg mb-2">View Your Stashes</h3><p className="mb-2 text-sm">See a list of all the stashes you've saved.</p><CodeBlock>git stash list</CodeBlock></div>
        <div className="bg-white p-6 rounded-lg border"><h3 className="font-semibold text-lg mb-2">Re-apply Your Stash</h3><p className="mb-2 text-sm">Apply the most recent stash and remove it from the list.</p><CodeBlock>git stash pop</CodeBlock></div>
        <div className="bg-white p-6 rounded-lg border"><h3 className="font-semibold text-lg mb-2">Apply Without Removing</h3><p className="mb-2 text-sm">Apply a stash but keep it in your stash list.</p><CodeBlock>{`# Apply the most recent stash
git stash apply

# Apply a specific stash
git stash apply stash@{1}`}</CodeBlock></div>
      </div>
    </>
  );
}

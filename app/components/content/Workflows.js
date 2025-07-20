export default function Workflows() {
    return (
      <>
        <h2 className="text-3xl font-bold mb-4">Common Industry Workflows</h2>
        <p className="mb-6">While the GitHub Flow is great, different teams and projects have different needs. Here are a couple of other popular branching strategies.</p>
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-2">GitFlow</h3>
              <p className="mb-4">A more structured and stricter workflow that's well-suited for projects with scheduled releases. It uses several types of branches:</p>
              <ul className="list-disc list-inside space-y-2">
                  <li><strong className="font-semibold">main (or master):</strong> Always reflects a production-ready state. Only receives merges from <code>release</code> and <code>hotfix</code> branches.</li>
                  <li><strong className="font-semibold">develop:</strong> The main development branch where all feature branches are merged. This is the source for release branches.</li>
                  <li><strong className="font-semibold">feature/*:</strong> Branched from <code>develop</code>. Used for new feature development. Merged back into <code>develop</code>.</li>
                  <li><strong className="font-semibold">release/*:</strong> Branched from <code>develop</code> when it's ready for a release. Used for final testing and bug fixes before merging into <code>main</code> and <code>develop</code>.</li>
                  <li><strong className="font-semibold">hotfix/*:</strong> Branched from <code>main</code> to fix critical bugs in production. Merged back into <code>main</code> and <code>develop</code>.</li>
              </ul>
          </div>
          <div className="bg-white p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-2">Trunk-Based Development</h3>
              <p className="mb-4">A simpler model where all developers commit to a single branch, the "trunk" (usually <code>main</code>). This is common in organizations with mature testing and CI/CD (Continuous Integration/Continuous Deployment) practices.</p>
              <ul className="list-disc list-inside space-y-2">
                  <li>Developers commit small, frequent changes directly to <code>main</code>.</li>
                  <li>Long-lived feature branches are discouraged. If needed, they are kept short.</li>
                  <li>Relies heavily on "feature flags" to hide incomplete features in production.</li>
                  <li>The emphasis is on keeping the trunk stable and always releasable.</li>
              </ul>
          </div>
        </div>
      </>
    );
  }
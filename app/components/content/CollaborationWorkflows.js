import { Users, GitBranch, GitMerge, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

export default function CollaborationWorkflows() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Users className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Collaboration Workflows</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Collaboration workflows define how teams work together on shared codebases, from basic fetch and pull operations to complex industry-standard workflows like Git Flow and trunk-based development.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What are Collaboration Workflows?</h2>
            <p className="text-gray-700 mb-4">
              Collaboration workflows are structured approaches to managing code changes in team environments, ensuring code quality, proper review processes, and smooth integration of changes.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Basic Operations</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Fetch vs Pull operations</li>
                  <li>• Push strategies</li>
                  <li>• Branch management</li>
                  <li>• Conflict resolution</li>
                  <li>• Code review processes</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitMerge className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Industry Workflows</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Git Flow</li>
                  <li>• GitHub Flow</li>
                  <li>• Trunk-based development</li>
                  <li>• Feature branch workflow</li>
                  <li>• Release management</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Fetch vs Pull Operations</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Git Fetch</h3>
              <ul className="text-green-700 space-y-2">
                <li>• <code>git fetch origin</code> - Downloads changes from remote</li>
                <li>• <code>git fetch --all</code> - Fetches from all remotes</li>
                <li>• <code>git fetch origin main</code> - Fetches specific branch</li>
                <li>• <code>git fetch --prune</code> - Removes stale remote references</li>
                <li>• <code>git fetch --dry-run</code> - Shows what would be fetched</li>
                <li>• <code>git fetch --tags</code> - Fetches tags only</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Git Pull</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <code>git pull origin main</code> - Fetches and merges changes</li>
                <li>• <code>git pull --rebase</code> - Rebase instead of merge</li>
                <li>• <code>git pull --ff-only</code> - Fast-forward only</li>
                <li>• <code>git pull --no-ff</code> - Always create merge commit</li>
                <li>• <code>git pull --squash</code> - Squash commits into one</li>
                <li>• <code>git pull --verbose</code> - Show detailed output</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">When to Use Each</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <strong>Use fetch when:</strong> You want to see changes before merging</li>
                <li>• <strong>Use fetch when:</strong> You want to review changes first</li>
                <li>• <strong>Use fetch when:</strong> You're working on complex merges</li>
                <li>• <strong>Use pull when:</strong> You want to quickly update your branch</li>
                <li>• <strong>Use pull when:</strong> You're confident about the changes</li>
                <li>• <strong>Use pull when:</strong> You're working on a simple workflow</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Push Strategies</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Safe Push Operations</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• <code>git push origin branch-name</code> - Push specific branch</li>
                <li>• <code>git push --set-upstream origin branch-name</code> - Set upstream</li>
                <li>• <code>git push --force-with-lease</code> - Safe force push</li>
                <li>• <code>git push --dry-run</code> - Preview push without executing</li>
                <li>• <code>git push --tags</code> - Push tags only</li>
                <li>• <code>git push --all</code> - Push all branches</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Advanced Push Techniques</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• <code>git push --force-with-lease</code> - Prevents overwriting others' work</li>
                <li>• <code>git push --atomic</code> - All-or-nothing push</li>
                <li>• <code>git push --signed</code> - Push with GPG signature</li>
                <li>• <code>git push --follow-tags</code> - Push commits and tags</li>
                <li>• <code>git push --mirror</code> - Mirror repository</li>
                <li>• <code>git push --delete origin branch-name</code> - Delete remote branch</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Industry Workflows</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Git Flow</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>main/master:</strong> Production-ready code</li>
                <li>• <strong>develop:</strong> Integration branch for features</li>
                <li>• <strong>feature/*:</strong> Individual feature branches</li>
                <li>• <strong>release/*:</strong> Release preparation branches</li>
                <li>• <strong>hotfix/*:</strong> Emergency production fixes</li>
                <li>• <strong>Support:</strong> Legacy version maintenance</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Trunk-Based Development</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <strong>main branch:</strong> Single source of truth</li>
                <li>• <strong>Short-lived branches:</strong> Hours to days</li>
                <li>• <strong>Continuous integration:</strong> Frequent merges</li>
                <li>• <strong>Feature flags:</strong> Control feature rollout</li>
                <li>• <strong>Automated testing:</strong> Comprehensive test suite</li>
                <li>• <strong>Fast feedback:</strong> Quick merge cycles</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Feature Branch Workflow</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• <strong>main branch:</strong> Always deployable</li>
                <li>• <strong>feature branches:</strong> One per feature</li>
                <li>• <strong>Pull requests:</strong> Code review process</li>
                <li>• <strong>Merge strategies:</strong> Squash, rebase, or merge</li>
                <li>• <strong>Branch naming:</strong> feature/description</li>
                <li>• <strong>Cleanup:</strong> Delete merged branches</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Collaboration Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Code Review Workflows</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• <strong>Pull request templates:</strong> Standardize review process</li>
                <li>• <strong>Review guidelines:</strong> Define review criteria</li>
                <li>• <strong>Automated checks:</strong> CI/CD integration</li>
                <li>• <strong>Review assignments:</strong> Rotate reviewers</li>
                <li>• <strong>Review metrics:</strong> Track review quality</li>
                <li>• <strong>Review automation:</strong> Auto-assign reviewers</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Conflict Resolution Strategies</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• <strong>Prevention:</strong> Frequent pulls and small commits</li>
                <li>• <strong>Communication:</strong> Coordinate with team members</li>
                <li>• <strong>Tools:</strong> Use merge tools and visual diff</li>
                <li>• <strong>Strategy:</strong> Choose merge vs rebase approach</li>
                <li>• <strong>Testing:</strong> Verify after conflict resolution</li>
                <li>• <strong>Documentation:</strong> Record resolution decisions</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Team Coordination</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• <strong>Branch policies:</strong> Enforce workflow rules</li>
                <li>• <strong>Code ownership:</strong> Define responsibility areas</li>
                <li>• <strong>Pair programming:</strong> Collaborative development</li>
                <li>• <strong>Mob programming:</strong> Team coding sessions</li>
                <li>• <strong>Code reviews:</strong> Peer review process</li>
                <li>• <strong>Knowledge sharing:</strong> Cross-training sessions</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Large Team Workflows</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• <strong>Monorepo management:</strong> Single repository for multiple projects</li>
                <li>• <strong>Team branching:</strong> Separate branches per team</li>
                <li>• <strong>Release coordination:</strong> Synchronized releases</li>
                <li>• <strong>Dependency management:</strong> Shared library management</li>
                <li>• <strong>Cross-team reviews:</strong> Inter-team collaboration</li>
                <li>• <strong>Escalation procedures:</strong> Conflict resolution processes</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Distributed Team Workflows</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• <strong>Time zone coordination:</strong> Overlap scheduling</li>
                <li>• <strong>Async communication:</strong> Documentation and comments</li>
                <li>• <strong>Video reviews:</strong> Screen sharing for complex changes</li>
                <li>• <strong>Written documentation:</strong> Clear process documentation</li>
                <li>• <strong>Automated processes:</strong> Reduce manual coordination</li>
                <li>• <strong>Cultural considerations:</strong> Respect different work styles</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Emergency Workflows</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>Hotfix procedures:</strong> Emergency production fixes</li>
                <li>• <strong>Rollback strategies:</strong> Quick reversion plans</li>
                <li>• <strong>Emergency contacts:</strong> On-call procedures</li>
                <li>• <strong>Bypass procedures:</strong> Emergency overrides</li>
                <li>• <strong>Communication protocols:</strong> Emergency notifications</li>
                <li>• <strong>Post-incident review:</strong> Learn from emergencies</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Choose workflow that fits your team size and project</li>
                  <li>• Document your workflow and processes</li>
                  <li>• Use automated tools to enforce workflow rules</li>
                  <li>• Regular team training on workflow procedures</li>
                  <li>• Continuously improve and adapt workflows</li>
                  <li>• Monitor workflow effectiveness and metrics</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Common Pitfalls</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Not following established workflow procedures</li>
                  <li>• Bypassing code review processes</li>
                  <li>• Not communicating changes to team members</li>
                  <li>• Using force push without coordination</li>
                  <li>• Not resolving conflicts promptly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
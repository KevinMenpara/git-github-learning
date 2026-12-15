import { Eye, MessageSquare, CheckCircle, AlertTriangle, Users, GitCommit } from 'lucide-react';

export default function CodeReview() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Eye className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Code Review</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Code review is a systematic examination of source code intended to find and fix mistakes overlooked in the initial development phase, improving both the overall quality of software and the developers' skills.
          </p>

          <div className="bg-linear-to-r from-blue-50 to-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is Code Review?</h2>
            <p className="text-gray-700 mb-4">
              Code review is a process where one or more people check a program, mainly by viewing and reading parts of its source code, either after implementation or as an interruption of programming.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Benefits</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Catch bugs and issues early</li>
                  <li>• Improve code quality and maintainability</li>
                  <li>• Share knowledge across the team</li>
                  <li>• Ensure coding standards compliance</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Users className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Goals</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Verify functionality and logic</li>
                  <li>• Check for security vulnerabilities</li>
                  <li>• Ensure performance considerations</li>
                  <li>• Validate test coverage</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Review Process</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Preparing for Review</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Ensure code compiles and tests pass</li>
                <li>• Self-review your changes first</li>
                <li>• Write clear commit messages</li>
                <li>• Update documentation if needed</li>
                <li>• Keep changes focused and small</li>
                <li>• Provide context in PR description</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Conducting Reviews</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Review the code, not the person</li>
                <li>• Be constructive and specific</li>
                <li>• Ask questions rather than making assumptions</li>
                <li>• Focus on the most important issues first</li>
                <li>• Use inline comments for specific feedback</li>
                <li>• Provide actionable suggestions</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Responding to Reviews</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Address all feedback promptly</li>
                <li>• Ask for clarification if needed</li>
                <li>• Explain your reasoning when disagreeing</li>
                <li>• Make changes and push updates</li>
                <li>• Thank reviewers for their time</li>
                <li>• Learn from feedback for future work</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">What to Review</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Functionality</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Does the code do what it's supposed to do?</li>
                <li>• Are edge cases handled properly?</li>
                <li>• Is error handling appropriate?</li>
                <li>• Are there any logical errors?</li>
                <li>• Does the implementation match requirements?</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Code Quality</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Is the code readable and well-structured?</li>
                <li>• Are naming conventions followed?</li>
                <li>• Is there appropriate documentation?</li>
                <li>• Are there any code smells or anti-patterns?</li>
                <li>• Is the code maintainable?</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Security</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Are inputs properly validated?</li>
                <li>• Is sensitive data handled securely?</li>
                <li>• Are there any injection vulnerabilities?</li>
                <li>• Is authentication/authorization correct?</li>
                <li>• Are secrets properly managed?</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Performance</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Are there any performance bottlenecks?</li>
                <li>• Is memory usage appropriate?</li>
                <li>• Are database queries optimized?</li>
                <li>• Is there unnecessary computation?</li>
                <li>• Are resources properly managed?</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Review Techniques</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Automated Review Tools</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Static code analysis (SonarQube, CodeClimate)</li>
                <li>• Linting tools (ESLint, Pylint, RuboCop)</li>
                <li>• Security scanners (Snyk, OWASP ZAP)</li>
                <li>• Performance analysis tools</li>
                <li>• Automated testing in CI/CD</li>
                <li>• Code coverage reporting</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Review Templates</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Create standardized review checklists</li>
                <li>• Use different templates for different types of changes</li>
                <li>• Include security and performance checklists</li>
                <li>• Add team-specific guidelines</li>
                <li>• Include links to relevant documentation</li>
              </ul>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Pair Programming</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Real-time code review during development</li>
                <li>• Immediate feedback and discussion</li>
                <li>• Knowledge sharing and learning</li>
                <li>• Reduced review time and context switching</li>
                <li>• Better collaboration and team building</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Large-Scale Reviews</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Break large changes into smaller reviews</li>
                <li>• Use multiple reviewers for different aspects</li>
                <li>• Schedule dedicated review sessions</li>
                <li>• Use tools for managing large diffs</li>
                <li>• Consider architectural review for major changes</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Cross-Team Reviews</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Involve experts from different domains</li>
                <li>• Review API changes with consuming teams</li>
                <li>• Include security team for sensitive changes</li>
                <li>• Coordinate with DevOps for infrastructure changes</li>
                <li>• Consider external consultants for specialized areas</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Emergency Reviews</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• Expedited review process for critical fixes</li>
                <li>• Focus on essential functionality and security</li>
                <li>• Use senior developers for quick validation</li>
                <li>• Document the emergency and review process</li>
                <li>• Follow up with full review after deployment</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep reviews focused and timely</li>
                  <li>• Be respectful and constructive</li>
                  <li>• Focus on the code, not the person</li>
                  <li>• Provide specific, actionable feedback</li>
                  <li>• Use automated tools to catch common issues</li>
                  <li>• Document review guidelines and standards</li>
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
                  <li>• Being too nitpicky about style preferences</li>
                  <li>• Not providing enough context in feedback</li>
                  <li>• Rushing through reviews</li>
                  <li>• Focusing only on syntax, not logic</li>
                  <li>• Not following up on requested changes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
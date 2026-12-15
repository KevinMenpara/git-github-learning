import { Bot, Code, Settings, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';

export default function Copilot() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Bot className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Copilot</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Copilot is an AI-powered code completion tool that helps developers write code faster and with fewer errors by suggesting whole lines or blocks of code as they type.
          </p>

          <div className="bg-linear-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is GitHub Copilot?</h2>
            <p className="text-gray-700 mb-4">
              GitHub Copilot is an AI pair programmer that uses machine learning to suggest code completions based on the context of your code, comments, and function names. It's trained on billions of lines of public code.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <Code className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Key Features</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Real-time code suggestions</li>
                  <li>• Multi-language support</li>
                  <li>• Context-aware completions</li>
                  <li>• Comment-to-code generation</li>
                  <li>• Function and class suggestions</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <Sparkles className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Supported Languages</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• JavaScript, TypeScript, Python</li>
                  <li>• Java, C++, C#, Go</li>
                  <li>• Ruby, PHP, Rust</li>
                  <li>• Swift, Kotlin, Scala</li>
                  <li>• And many more</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Getting Started with Copilot</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Setup and Installation</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Subscribe to GitHub Copilot (individual or organization)</li>
                <li>• Install GitHub Copilot extension in VS Code</li>
                <li>• Sign in with your GitHub account</li>
                <li>• Authorize Copilot to access your repositories</li>
                <li>• Configure Copilot settings and preferences</li>
                <li>• Start coding with AI assistance</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Basic Usage</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• <strong>Tab:</strong> Accept suggestion</li>
                <li>• <strong>Alt + ] or Alt + [:</strong> Cycle through suggestions</li>
                <li>• <strong>Esc:</strong> Dismiss suggestion</li>
                <li>• <strong>Ctrl + Enter:</strong> Show all suggestions</li>
                <li>• <strong>Ctrl + I:</strong> Trigger inline suggestion</li>
                <li>• <strong>Ctrl + Shift + I:</strong> Generate code from comment</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Features</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Comment-to-Code Generation</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Write descriptive comments in natural language</li>
                <li>• Use <code>Ctrl + Shift + I</code> to generate code</li>
                <li>• Be specific about function requirements</li>
                <li>• Include input/output specifications</li>
                <li>• Mention error handling requirements</li>
                <li>• Specify performance considerations</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Multi-line Suggestions</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Copilot suggests entire functions and classes</li>
                <li>• Complete method implementations</li>
                <li>• Generate test cases and examples</li>
                <li>• Create data structures and algorithms</li>
                <li>• Generate boilerplate code</li>
                <li>• Suggest error handling patterns</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">Context Awareness</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Understands project structure and patterns</li>
                <li>• Learns from your coding style</li>
                <li>• Suggests based on imported libraries</li>
                <li>• Considers existing variable names</li>
                <li>• Adapts to framework conventions</li>
                <li>• Respects project-specific patterns</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Best Practices</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Writing Effective Prompts</h3>
              <ul className="text-red-700 space-y-2">
                <li>• Be specific and descriptive in comments</li>
                <li>• Include function signatures when possible</li>
                <li>• Specify data types and constraints</li>
                <li>• Mention error handling requirements</li>
                <li>• Include performance considerations</li>
                <li>• Use consistent naming conventions</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Code Review and Validation</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• Always review generated code before using</li>
                <li>• Test generated functions and methods</li>
                <li>• Verify security implications</li>
                <li>• Check for performance issues</li>
                <li>• Ensure code follows project standards</li>
                <li>• Validate error handling logic</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Integration with Workflow</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Use Copilot for repetitive tasks</li>
                <li>• Generate boilerplate code quickly</li>
                <li>• Create test cases and examples</li>
                <li>• Explore different implementation approaches</li>
                <li>• Learn new patterns and techniques</li>
                <li>• Speed up documentation writing</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Custom Training and Fine-tuning</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Copilot learns from your coding patterns</li>
                <li>• Adapts to project-specific conventions</li>
                <li>• Learns from codebase structure</li>
                <li>• Improves suggestions over time</li>
                <li>• Considers team coding standards</li>
                <li>• Adapts to framework-specific patterns</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Advanced Prompting Techniques</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Use detailed function specifications</li>
                <li>• Include edge case descriptions</li>
                <li>• Specify performance requirements</li>
                <li>• Mention security considerations</li>
                <li>• Include testing requirements</li>
                <li>• Specify error handling strategies</li>
              </ul>
            </div>
            <div className="bg-lime-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-lime-800 mb-3">Multi-language Projects</h3>
              <ul className="text-lime-700 space-y-2">
                <li>• Copilot works across different languages</li>
                <li>• Suggests appropriate language-specific patterns</li>
                <li>• Understands language interop requirements</li>
                <li>• Generates language-specific boilerplate</li>
                <li>• Adapts to language conventions</li>
                <li>• Suggests appropriate libraries and frameworks</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Security and Privacy</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Security Considerations</h3>
              <ul className="text-amber-700 space-y-2">
                <li>• Review generated code for security vulnerabilities</li>
                <li>• Be cautious with authentication and authorization code</li>
                <li>• Validate input handling and sanitization</li>
                <li>• Check for SQL injection and XSS vulnerabilities</li>
                <li>• Verify encryption and hashing implementations</li>
                <li>• Test generated security-related code thoroughly</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Privacy and Data Handling</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Copilot may send code context to GitHub servers</li>
                <li>• Be mindful of sensitive information in comments</li>
                <li>• Avoid including API keys or secrets in prompts</li>
                <li>• Review privacy settings and data usage</li>
                <li>• Understand data retention policies</li>
                <li>• Consider using Copilot in private repositories</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Troubleshooting and Optimization</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Common Issues</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>No suggestions appearing:</strong> Check internet connection and authentication</li>
                <li>• <strong>Poor quality suggestions:</strong> Improve prompt specificity</li>
                <li>• <strong>Slow response times:</strong> Check network and server status</li>
                <li>• <strong>Incorrect suggestions:</strong> Review and refine prompts</li>
                <li>• <strong>Extension not working:</strong> Reinstall and reauthorize</li>
                <li>• <strong>Subscription issues:</strong> Verify billing and access</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Performance Optimization</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Use specific and clear prompts</li>
                <li>• Provide context through comments</li>
                <li>• Use consistent naming conventions</li>
                <li>• Break down complex requirements</li>
                <li>• Iterate on suggestions to improve quality</li>
                <li>• Learn from accepted suggestions</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Always review generated code before using</li>
                  <li>• Write clear and specific prompts</li>
                  <li>• Test generated code thoroughly</li>
                  <li>• Use Copilot as a learning tool</li>
                  <li>• Maintain code quality standards</li>
                  <li>• Keep security considerations in mind</li>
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
                  <li>• Blindly accepting all suggestions</li>
                  <li>• Not reviewing generated code</li>
                  <li>• Including sensitive information in prompts</li>
                  <li>• Relying too heavily on AI suggestions</li>
                  <li>• Not testing generated code</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
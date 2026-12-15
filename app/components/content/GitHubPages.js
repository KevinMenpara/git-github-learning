import { Globe, GitBranch, Settings, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

export default function GitHubPages() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Globe className="w-8 h-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">GitHub Pages</h1>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            GitHub Pages is a static site hosting service that takes files from a GitHub repository, runs them through a build process, and publishes a website. It's perfect for project documentation, personal portfolios, and static web applications.
          </p>

          <div className="bg-linear-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What is GitHub Pages?</h2>
            <p className="text-gray-700 mb-4">
              GitHub Pages allows you to host static websites directly from your GitHub repository. It supports custom domains, HTTPS, and can be configured to build from various source formats.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-sm">
                <FileText className="w-6 h-6 text-blue-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Supported Formats</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• HTML, CSS, JavaScript</li>
                  <li>• Jekyll (Ruby-based static site generator)</li>
                  <li>• Hugo, Gatsby, Next.js (with build tools)</li>
                  <li>• Markdown files</li>
                  <li>• Any static content</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-sm">
                <GitBranch className="w-6 h-6 text-green-500 mb-2" />
                <h4 className="font-semibold text-gray-800">Use Cases</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Project documentation</li>
                  <li>• Personal portfolios</li>
                  <li>• Blog sites</li>
                  <li>• Landing pages</li>
                  <li>• Demo applications</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Setting Up GitHub Pages</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Repository Setup</h3>
              <ul className="text-green-700 space-y-2">
                <li>• Create a public repository (or use private with GitHub Pro)</li>
                <li>• Add your website files to the repository</li>
                <li>• Go to Settings → Pages</li>
                <li>• Choose source branch (main, gh-pages, or /docs)</li>
                <li>• Select folder (root or /docs)</li>
                <li>• Click "Save" to enable Pages</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Basic HTML Setup</h3>
              <div className="bg-gray-900 text-blue-400 p-4 rounded-sm text-sm overflow-x-auto">
                <pre>{`<!DOCTYPE html>
<html>
<head>
    <title>My GitHub Pages Site</title>
</head>
<body>
    <h1>Hello, GitHub Pages!</h1>
    <p>This is my first GitHub Pages site.</p>
</body>
</html>`}</pre>
              </div>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">Jekyll Setup</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• Create <code>_config.yml</code> for Jekyll configuration</li>
                <li>• Use <code>_posts/</code> directory for blog posts</li>
                <li>• Create <code>_layouts/</code> for page templates</li>
                <li>• Use <code>_includes/</code> for reusable components</li>
                <li>• Add <code>Gemfile</code> for dependencies</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Advanced Configuration</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">Custom Domains</h3>
              <ul className="text-purple-700 space-y-2">
                <li>• Add custom domain in Settings → Pages</li>
                <li>• Create <code>CNAME</code> file with your domain</li>
                <li>• Configure DNS records (A or CNAME)</li>
                <li>• Enable HTTPS for custom domains</li>
                <li>• Use apex domains (example.com) or subdomains (www.example.com)</li>
              </ul>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">GitHub Actions for Pages</h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Use <code>actions/deploy-pages@v2</code> action</li>
                <li>• Build static sites with Node.js, Python, etc.</li>
                <li>• Deploy to GitHub Pages automatically</li>
                <li>• Configure build steps in workflow</li>
                <li>• Use different branches for source and deployment</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Jekyll Configuration</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-sm text-sm overflow-x-auto">
                <pre>{`# _config.yml
title: My Site
description: A description of my site
baseurl: "" # for project pages
url: "https://username.github.io" # for user pages

# Build settings
markdown: kramdown
plugins:
  - jekyll-feed
  - jekyll-seo-tag

# Collections
collections:
  posts:
    output: true
    permalink: /:collection/:name/`}</pre>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Rare and Advanced Scenarios</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Project Pages vs User Pages</h3>
              <ul className="text-red-700 space-y-2">
                <li>• <strong>User Pages:</strong> username.github.io repository</li>
                <li>• <strong>Project Pages:</strong> Any repository with Pages enabled</li>
                <li>• User Pages serve from root directory</li>
                <li>• Project Pages can serve from /docs or gh-pages branch</li>
                <li>• Different URL structures and configurations</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">Static Site Generators</h3>
              <ul className="text-orange-700 space-y-2">
                <li>• <strong>Hugo:</strong> Fast Go-based static site generator</li>
                <li>• <strong>Gatsby:</strong> React-based static site generator</li>
                <li>• <strong>Next.js:</strong> React framework with static export</li>
                <li>• <strong>VuePress:</strong> Vue-based documentation site generator</li>
                <li>• <strong>Docusaurus:</strong> React-based documentation site</li>
              </ul>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">Advanced Build Configurations</h3>
              <ul className="text-pink-700 space-y-2">
                <li>• Use <code>.github/workflows/deploy.yml</code> for custom builds</li>
                <li>• Build with Node.js, Python, Ruby, or other tools</li>
                <li>• Deploy to different environments (staging, production)</li>
                <li>• Use environment variables and secrets</li>
                <li>• Implement caching for faster builds</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">Security and Performance</h2>
          <div className="space-y-6 mb-8">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Security Considerations</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Don't commit sensitive data (API keys, passwords)</li>
                <li>• Use environment variables for secrets</li>
                <li>• Enable HTTPS for all sites</li>
                <li>• Validate user inputs in client-side code</li>
                <li>• Use Content Security Policy headers</li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">Performance Optimization</h3>
              <ul className="text-cyan-700 space-y-2">
                <li>• Minimize and compress CSS/JavaScript</li>
                <li>• Optimize images and use appropriate formats</li>
                <li>• Use CDN for external resources</li>
                <li>• Implement lazy loading for images</li>
                <li>• Use caching headers appropriately</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-sm">
            <div className="flex">
              <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Best Practices</h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Keep your site simple and fast</li>
                  <li>• Use semantic HTML and accessible design</li>
                  <li>• Test your site across different browsers</li>
                  <li>• Optimize for mobile devices</li>
                  <li>• Use descriptive commit messages</li>
                  <li>• Keep dependencies updated</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-sm mt-6">
            <div className="flex">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Limitations</h3>
                <ul className="text-yellow-700 space-y-1 text-sm">
                  <li>• Static content only (no server-side processing)</li>
                  <li>• No database or dynamic functionality</li>
                  <li>• Limited to 1GB repository size</li>
                  <li>• Build time limits for GitHub Actions</li>
                  <li>• No server-side includes or PHP</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
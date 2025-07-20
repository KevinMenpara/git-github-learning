import CodeBlock from '../ui/CodeBlock';
export default function Tags() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Tags & .gitignore</h2>
      <p className="mb-6">These two features help you mark important points in your history and keep your repository clean from unnecessary files.</p>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-xl font-bold mb-2">Tags: Marking Releases</h3>
            <p className="mb-4">Tags are used to mark specific points in your repository's history as being important, typically for releases (e.g., <code>v1.0.0</code>).</p>
            <h4 className="font-semibold mb-1">Create an annotated tag:</h4>
            <CodeBlock>{`git tag -a v1.0 -m "Release version 1.0"`}</CodeBlock>
            <h4 className="font-semibold mt-4 mb-1">Push tags to remote:</h4>
            <p className="text-sm mb-1">Tags are not pushed by default.</p>
            <CodeBlock>git push origin --tags</CodeBlock>
        </div>
        <div className="bg-white p-6 rounded-lg border">
            <h3 className="text-xl font-bold mb-2">.gitignore: Ignoring Files</h3>
            <p className="mb-4">There are always files you don't want Git to track, like compiled code, dependency folders (<code>node_modules</code>), or log files. You can tell Git to ignore these by creating a file named <code>.gitignore</code> in your project's root directory.</p>
            <h4 className="font-semibold mb-1">Example .gitignore file:</h4>
            <CodeBlock>{`# Ignore dependency folders
node_modules/
vendor/

# Ignore compiled files
*.log
*.tmp
dist/

# Ignore OS-specific files
.DS_Store
Thumbs.db`}</CodeBlock>
        </div>
      </div>
    </>
  );
}

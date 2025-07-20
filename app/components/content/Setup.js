import CodeBlock from '../ui/CodeBlock';

export default function Setup() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-4">Initial Setup</h2>
      <p className="mb-6">Before you can start using Git, you need to install it and configure it with your identity. This information is attached to every commit you make, so it's a crucial first step.</p>
      <h3 className="text-xl font-semibold mb-2">1. Install Git</h3>
      <p className="mb-4">Visit the official <a href="https://git-scm.com/downloads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Git website</a> and download the installer for your operating system (Windows, Mac, or Linux). Follow the installation instructions.</p>
      <h3 className="text-xl font-semibold mb-2">2. Configure Your Identity</h3>
      <p className="mb-4">Open your terminal or command prompt and run the following commands, replacing the placeholder text with your actual name and email. This should be the same email you use for your GitHub account.</p>
      <CodeBlock>{`git config --global user.name "Your Name"`}</CodeBlock>
      <CodeBlock>{`git config --global user.email "youremail@example.com"`}</CodeBlock>
      <p className="mt-4 text-sm text-gray-600">The <code>--global</code> flag tells Git to use this information for every repository on your system. You can also set user/email for specific repositories by omitting the flag inside a repo directory.</p>
    </>
  );
}
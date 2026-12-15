'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/** A terminal-style code block with a one-click copy button. */
export default function CodeBlock({ children, language = 'bash' }) {
  const [copied, setCopied] = useState(false);
  const text = typeof children === 'string' ? children : String(children ?? '');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text is still selectable.
    }
  }

  return (
    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm my-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-xs uppercase">{language}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? 'Copied' : 'Copy code'}
          className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs text-gray-300 hover:bg-gray-800 hover:text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {/* Reset the global <pre> styles: the outer box already provides them. */}
      <pre className="m-0 p-0 bg-transparent text-green-400 whitespace-pre-wrap overflow-x-auto">{text}</pre>
    </div>
  );
}

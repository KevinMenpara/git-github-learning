'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CodeBlock({ children, language = 'bash' }) {
  return (
    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto my-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-xs uppercase">{language}</span>
      </div>
      <pre className="whitespace-pre-wrap">{children}</pre>
    </div>
  );
}
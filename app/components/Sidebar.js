'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { navItems, topicHref } from '../lib/topics';

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const isActive = (id) => pathname === topicHref(id) || pathname === topicHref(id).replace(/\/$/, '');

  const q = query.trim().toLowerCase();
  const phases = navItems
    .map((phase) => ({
      ...phase,
      items: q ? phase.items.filter((item) => item.label.toLowerCase().includes(q) || item.id.includes(q)) : phase.items,
    }))
    .filter((phase) => phase.items.length > 0);
  const firstMatch = phases[0]?.items[0];

  function onKeyDown(e) {
    if (e.key === 'Enter' && q && firstMatch) {
      router.push(topicHref(firstMatch.id));
      setQuery('');
      onNavigate?.();
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  }

  return (
    <aside className="w-64 bg-white h-full p-6 border-r border-gray-200 overflow-y-auto shadow-lg">
      <div className="mb-6">
        <Link href="/" onClick={onNavigate} className="block">
          <span className="block text-2xl font-bold text-gray-800 mb-2">Git & GitHub Path</span>
        </Link>
        <p className="text-sm text-gray-600 mb-0">Master version control step by step</p>
      </div>

      <div className="relative mb-6">
        <label htmlFor="topic-search" className="sr-only">Find a topic</label>
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
        <input
          id="topic-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Find a topic"
          autoComplete="off"
          className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-hidden focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <nav aria-label="Topics">
        {phases.length === 0 && <p className="text-sm text-gray-600">No topics match &ldquo;{query}&rdquo;.</p>}
        {phases.map((phaseItem) => (
          <div key={phaseItem.phase} className="phase-section">
            <span className="phase-title">{phaseItem.phase}</span>
            {phaseItem.items.map((item) => (
              <div key={item.id} className="nav-item">
                <Link
                  href={topicHref(item.id)}
                  onClick={() => {
                    setQuery('');
                    onNavigate?.();
                  }}
                  aria-current={isActive(item.id) ? 'page' : undefined}
                  className={`sidebar-link flex items-center ${isActive(item.id) ? 'active' : ''}`}
                >
                  <item.icon className="mr-3" size={18} aria-hidden="true" />
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

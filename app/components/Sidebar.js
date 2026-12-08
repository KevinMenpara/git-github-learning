'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems, topicHref } from '../lib/topics';

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();
  const isActive = (id) => pathname === topicHref(id) || pathname === topicHref(id).replace(/\/$/, '');

  return (
    <aside className="w-64 bg-white h-full p-6 border-r border-gray-200 overflow-y-auto shadow-lg">
      <div className="mb-8">
        <Link href="/" onClick={onNavigate} className="block">
          <span className="block text-2xl font-bold text-gray-800 mb-2">Git & GitHub Path</span>
        </Link>
        <p className="text-sm text-gray-600">Master version control step by step</p>
      </div>
      <nav aria-label="Topics">
        {navItems.map((phaseItem) => (
          <div key={phaseItem.phase} className="phase-section">
            <span className="phase-title">{phaseItem.phase}</span>
            {phaseItem.items.map((item) => (
              <div key={item.id} className="nav-item">
                <Link
                  href={topicHref(item.id)}
                  onClick={onNavigate}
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

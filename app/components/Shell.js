'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

/** Page frame: sidebar (a drawer on mobile) and the main content area. */
export default function Shell({ children }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const close = () => setMobileMenuOpen(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden fixed inset-0 bg-black bg-opacity-50 z-20`}
        onClick={close}
        aria-hidden="true"
      ></div>
      <div
        className={`${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:sticky md:top-0 h-screen transition-transform duration-300 ease-in-out z-30`}
      >
        <Sidebar onNavigate={close} />
      </div>

      <main className="flex-1 min-w-0 p-6 md:p-10">
        <header className="md:hidden flex justify-between items-center mb-6 bg-white rounded-lg p-4 shadow-sm">
          <span className="text-lg font-bold text-gray-800">Git & GitHub Path</span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open topics"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <Menu size={24} />
          </button>
        </header>
        <div className="content-section">{children}</div>
      </main>
    </div>
  );
}

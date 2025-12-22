'use client';

import { Search, Bell, HelpCircle, Menu } from 'lucide-react';

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md transition-all sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-gray-700 lg:hidden">
          <Menu className="h-6 w-6" />
        </button>
        
        {/* Global Search */}
        <div className="relative hidden sm:block w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search for teachers, courses, or reports..."
            className="h-10 w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* Help */}
        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors">
          <HelpCircle className="h-5 w-5" />
        </button>

        <div className="h-6 w-px bg-gray-200 mx-2 hidden sm:block"></div>

        {/* Profile Dropdown Trigger (Simple View) */}
        <button className="flex items-center gap-3 rounded-full py-1 pr-3 pl-1 hover:bg-gray-50 transition-colors">
            <div className="h-8 w-8 rounded-full bg-secondary text-white flex items-center justify-center text-sm font-bold shadow-sm">
                AD
            </div>
            <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-gray-900 leading-none">Admin User</p>
                <p className="text-xs text-gray-500 mt-1 leading-none">School Administrator</p>
            </div>
        </button>
      </div>
    </header>
  );
}


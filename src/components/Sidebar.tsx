'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, BookOpen, GraduationCap, Settings, LogOut } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Teachers', href: '/teachers', icon: Users },
  { name: 'Courses', href: '/courses', icon: BookOpen },
  { name: 'TCAT', href: '/tcat', icon: GraduationCap },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-72 bg-secondary text-white transition-transform border-r border-gray-200">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-20 items-center gap-3 px-6 border-b border-white/10">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold text-xl shadow-lg shadow-primary/20">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight">Schoolinka</span>
              <span className="text-xs text-blue-200 font-medium tracking-wide uppercase">School Dashboard</span>
            </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <ul className="space-y-1.5">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/20'
                        : 'text-blue-100 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 transition-colors ${isActive ? 'text-primary' : 'text-blue-200 group-hover:text-white'}`} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* User Profile */}
        <div className="border-t border-white/10 p-4 m-2 bg-white/5 rounded-xl">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 rounded-full bg-primary/20 ring-2 ring-primary/30 flex items-center justify-center text-primary font-bold text-sm bg-white">
               AD
             </div>
             <div className="flex-1 min-w-0">
               <p className="text-sm font-semibold text-white truncate">Admin User</p>
               <p className="text-xs text-blue-200 truncate">admin@schoolinka.com</p>
             </div>
             <button className="text-blue-300 hover:text-white transition-colors">
               <LogOut className="h-5 w-5" />
             </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

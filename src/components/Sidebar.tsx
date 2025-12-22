'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, BookOpen, GraduationCap, Settings, HelpCircle, FileText } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Teachers', href: '/dashboard/teachers', icon: Users },
  { name: 'Courses', href: '/dashboard/courses', icon: BookOpen },
  { name: 'TCAT', href: '/dashboard/tcat', icon: GraduationCap },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-72 bg-secondary text-white transition-transform border-r border-gray-200">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-20 items-center gap-3 px-6 border-b border-white/10 bg-secondary/50 backdrop-blur-sm">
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

           {/* Support Link Area */}
           <div className="mt-8 px-4">
              <p className="text-xs font-semibold text-blue-300 uppercase tracking-wider mb-2">Support</p>
              <a href="#" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-100 hover:bg-white/5 hover:text-white transition-colors">
                  <HelpCircle className="h-5 w-5 text-blue-200" />
                  Help Center
              </a>
           </div>
        </div>

        {/* Footer (Version/Copyright) - Replaced Profile since it's in TopNav */}
        <div className="p-6 border-t border-white/10 text-xs text-blue-300 text-center">
            <p>&copy; {new Date().getFullYear()} Schoolinka Inc.</p>
            <p className="mt-1 opacity-60">Version 1.0.2</p>
        </div>
      </div>
    </aside>
  );
}

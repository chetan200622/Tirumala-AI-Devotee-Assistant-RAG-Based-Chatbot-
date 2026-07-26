'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, MessageSquare, LogOut } from 'lucide-react';
import { apiService } from '../../lib/api-client';
import { clsx } from 'clsx';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Analytics Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Document Management', href: '/admin/documents', icon: FileText },
    { name: 'Devotee Feedback', href: '/admin/feedback', icon: MessageSquare },
  ];

  const handleLogout = () => {
    apiService.logoutAdmin();
    window.location.href = '/login';
  };

  return (
    <aside className="w-64 border-r border-amber-500/20 bg-slate-900 text-slate-200 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between">
      <div className="space-y-6">
        <div className="px-3 py-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-400">Admin Control Center</h2>
          <p className="text-xs text-slate-400 mt-1">TTD Knowledge Base Management</p>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout Session
        </button>
      </div>
    </aside>
  );
};

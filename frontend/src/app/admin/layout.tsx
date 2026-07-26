import React from 'react';
import { AdminSidebar } from '../../components/ui/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)]">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-y-auto bg-slate-900/50">{children}</main>
    </div>
  );
}

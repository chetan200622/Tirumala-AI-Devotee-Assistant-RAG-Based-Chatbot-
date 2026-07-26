'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, MessageSquare, Home, Sun, Moon } from 'lucide-react';
import { Button } from './button';

export const Navbar: React.FC = () => {
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-white shadow-md shadow-amber-600/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-slate-900 dark:text-white leading-tight">
              Tirumala AI <span className="text-amber-600">Devotee Assistant</span>
            </span>
            <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">Official TTD Knowledge Base</span>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex items-center gap-1.5">
              <Home className="w-4 h-4" />
              Home
            </Button>
          </Link>
          <Link href="/chat">
            <Button variant="primary" size="sm" className="flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              Ask Chatbot
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" size="sm" className="flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              Admin Portal
            </Button>
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
        </nav>
      </div>
    </header>
  );
};

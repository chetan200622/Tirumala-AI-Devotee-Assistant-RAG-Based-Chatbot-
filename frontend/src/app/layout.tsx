import React from 'react';
import './globals.css';
import { Navbar } from '../components/ui/navbar';

export const metadata = {
  title: 'Tirumala AI Devotee Assistant | Official TTD Guidelines Chatbot',
  description: 'AI-powered devotee assistant providing accurate answers on Darshan, accommodation, laddus, dress codes, and temple rules strictly grounded in official TTD documents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}

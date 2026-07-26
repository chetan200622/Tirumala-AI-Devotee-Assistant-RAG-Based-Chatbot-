import React from 'react';
import Link from 'next/link';
import { MessageSquare, ShieldCheck, BookOpen, Clock, Sparkles, Shirt, Ticket, Hotel, Utensils } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function LandingPage() {
  const suggestedQuestions = [
    {
      icon: Ticket,
      title: "₹300 Special Entry Darshan",
      description: "How to book online, quota release dates, and laddu distribution rules.",
      category: "Darshan Rules"
    },
    {
      icon: Shirt,
      title: "Devotee Dress Code",
      description: "Strict dress code guidelines for male and female pilgrims visiting the temple.",
      category: "Temple Guidelines"
    },
    {
      icon: Hotel,
      title: "Accommodation Booking",
      description: "Online booking rules, CRO counter locations, and cottage extension policies.",
      category: "Stay Guidance"
    },
    {
      icon: Utensils,
      title: "Free Annaprasadam",
      description: "Timings and dining hall locations at Matrusri Tarigonda Vengamamba complex.",
      category: "Prasadam"
    }
  ];

  return (
    <div className="flex-1 bg-gradient-to-b from-amber-500/5 via-transparent to-slate-50 dark:to-slate-950">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wide">
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          Powered by Official TTD Knowledge Base (RAG Pipeline)
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-3xl mx-auto leading-tight">
          Your Intelligent Guide for <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700">Tirumala Pilgrimage</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Ask questions naturally about Darshan timings, ticket quotas, accommodation, dress codes, and sevas. Receive immediate answers strictly grounded in official TTD documents with page citations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/chat">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4 shadow-lg shadow-amber-600/30">
              <MessageSquare className="w-5 h-5 mr-2" />
              Start Devotee Chat
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-6 py-4">
              <ShieldCheck className="w-5 h-5 mr-2" />
              Admin Portal
            </Button>
          </Link>
        </div>
      </section>

      {/* Suggested Topics Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Popular Devotee Inquiries</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Click any topic to start an instant conversation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {suggestedQuestions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link key={idx} href={`/chat?query=${encodeURIComponent(item.title)}`}>
                <Card className="h-full border-amber-500/20 hover:border-amber-500/50 hover:scale-[1.02] cursor-pointer group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="default" className="w-fit mb-2">{item.category}</Badge>
                    <CardTitle className="text-lg group-hover:text-amber-600 transition-colors">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="border-t border-amber-500/15 bg-white/50 dark:bg-slate-900/50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Strictly Official Content</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Responses are generated exclusively from official TTD handbook PDFs and notifications.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Verifiable Page Citations</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Every answer includes document name and section details for total trust and transparency.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Fast & Accessible</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Designed for devotees of all ages with clear typography and instant assistance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

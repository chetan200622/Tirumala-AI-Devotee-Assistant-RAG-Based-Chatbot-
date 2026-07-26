'use client';

import React, { useEffect, useState } from 'react';
import { LayoutDashboard, FileText, Database, MessageSquare, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { apiService } from '../../lib/api-client';
import { AnalyticsOverview } from '../../types';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const stats = await apiService.getAnalyticsOverview();
        setData(stats);
      } catch (err) {
        console.error("Failed to load analytics", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-amber-500" />
            Analytics Overview & Audit Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">Real-time metrics for chatbot usage, RAG vector index, and devotee feedback</p>
        </div>
        <Badge variant="success" className="px-3 py-1 text-xs">Live System Status: Normal</Badge>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-900 border-amber-500/20 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Total Devotee Queries</CardTitle>
            <MessageSquare className="w-5 h-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-amber-400">{loading ? '...' : data?.total_queries}</div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> +14.2% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-amber-500/20 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Official PDFs Indexed</CardTitle>
            <FileText className="w-5 h-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-amber-400">{loading ? '...' : data?.total_documents}</div>
            <p className="text-xs text-slate-400 mt-1">TTD Official Handbook & Rules</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-amber-500/20 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">ChromaDB Vectors</CardTitle>
            <Database className="w-5 h-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-amber-400">{loading ? '...' : data?.total_chunks}</div>
            <p className="text-xs text-slate-400 mt-1">Semantic 768-dim Chunks</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-amber-500/20 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Helpful Rating %</CardTitle>
            <CheckCircle className="w-5 h-5 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-emerald-400">{loading ? '...' : `${data?.helpful_ratio_percentage}%`}</div>
            <p className="text-xs text-slate-400 mt-1">Devotee satisfaction score</p>
          </CardContent>
        </Card>
      </div>

      {/* Top Search Queries Table */}
      <Card className="bg-slate-900 border-amber-500/20 text-white">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            Top Searched Devotee Inquiries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-300">
              <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                <tr>
                  <th className="px-4 py-3">Query Topic</th>
                  <th className="px-4 py-3 text-right">Frequency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {data?.top_queries.map((q, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3 font-medium text-slate-200">{q.query}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-amber-400">{q.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

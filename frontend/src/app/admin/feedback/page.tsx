'use client';

import React from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, MessageCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';

export default function AdminFeedbackPage() {
  const mockFeedbackList = [
    {
      id: "fb_01",
      query: "What are the rules for ₹300 Special Entry Darshan?",
      response: "₹300 Special Entry Darshan tickets are available online. Each ticket includes 1 free laddu prasadam.",
      rating: "helpful",
      comment: "Very clear instructions!",
      created_at: "2026-07-25 14:20:00"
    },
    {
      id: "fb_02",
      query: "Can men wear trousers in Darshan queue?",
      response: "No. According to TTD dress code, male devotees must wear Dhoti or Pyjama with Shirt/Kurta. Trousers/jeans are restricted.",
      rating: "helpful",
      comment: "Saved me from returning at the entrance counter.",
      created_at: "2026-07-25 15:10:00"
    },
    {
      id: "fb_03",
      query: "Is accommodation available near railway station?",
      response: "Official TTD cottages are at Tirumala. Srinivasam & Vishnu Nivasam rest houses are located in Tirupati town near station.",
      rating: "unhelpful",
      comment: "Wanted contact numbers of Vishnu Nivasam.",
      created_at: "2026-07-25 16:45:00"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-amber-500" />
          Devotee Feedback & Query Log Audit
        </h1>
        <p className="text-sm text-slate-400 mt-1">Review ratings (👍 / 👎) and qualitative feedback left by pilgrims</p>
      </div>

      <Card className="bg-slate-900 border-amber-500/20 text-white">
        <CardHeader>
          <CardTitle className="text-lg">Recent Devotee Feedback Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockFeedbackList.map((fb) => (
              <div key={fb.id} className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {fb.rating === 'helpful' ? (
                      <Badge variant="success" className="flex items-center gap-1">
                        <ThumbsUp className="w-3.5 h-3.5" /> Helpful (👍)
                      </Badge>
                    ) : (
                      <Badge variant="warning" className="flex items-center gap-1">
                        <ThumbsDown className="w-3.5 h-3.5" /> Needs Improvement (👎)
                      </Badge>
                    )}
                    <span className="text-xs text-slate-500">{fb.created_at}</span>
                  </div>
                </div>

                <div className="text-sm">
                  <span className="text-xs font-semibold text-amber-400">Devotee Asked:</span>
                  <p className="text-slate-200 font-medium">{fb.query}</p>
                </div>

                <div className="text-xs bg-slate-900 p-2.5 rounded-lg text-slate-300 border border-slate-800">
                  <span className="font-semibold text-slate-400">AI Response: </span>
                  {fb.response}
                </div>

                {fb.comment && (
                  <div className="text-xs flex items-start gap-1.5 text-amber-300 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                    <MessageCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span><strong>Devotee Comment:</strong> "{fb.comment}"</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

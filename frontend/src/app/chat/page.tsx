'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, BookOpen, ThumbsUp, ThumbsDown, RefreshCw, User, Bot } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { apiService } from '../../lib/api-client';
import { ChatMessage, SourceCitation } from '../../types';

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: 'Om Namo Venkatesaya! 🙏 Welcome to the official Tirumala AI Devotee Assistant. How can I guide your pilgrimage today?',
      citations: []
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedChips = [
    "₹300 Special Entry Darshan rules",
    "Dress code for men and women",
    "Accommodation booking at Tirumala",
    "Free Annaprasadam timings",
    "Mobile phone and electronic deposit counters",
    "Laddu prasadam quota per ticket"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = textToSend || inputQuery;
    if (!queryText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: queryText
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsLoading(true);

    try {
      const response = await apiService.sendChatMessage(queryText, sessionId, messages);
      setSessionId(response.session_id);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: response.response,
        citations: response.citations
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting to backend services right now. Please verify backend is running on http://localhost:8000.",
        citations: []
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = async (msgId: string, rating: 'helpful' | 'unhelpful') => {
    setMessages(prev =>
      prev.map(m => (m.id === msgId ? { ...m, feedback: rating } : m))
    );

    const targetMsg = messages.find(m => m.id === msgId);
    if (targetMsg) {
      try {
        await apiService.submitFeedback({
          session_id: sessionId,
          query: "Devotee feedback submission",
          response: targetMsg.content,
          rating: rating
        });
      } catch (e) {
        console.error("Failed to submit feedback", e);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto p-2 sm:p-4 h-[calc(100vh-4rem)]">
      {/* Header Banner */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 sm:p-4 mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">Tirumala AI Devotee Assistant</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Strictly Grounded in Official TTD Documents</p>
          </div>
        </div>
        <Badge variant="default">Phase 1 Infrastructure Active</Badge>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-3 sm:p-4 rounded-xl border border-amber-500/15 bg-white dark:bg-slate-900 shadow-inner">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0 text-xs shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-amber-600 text-white rounded-br-none shadow-md shadow-amber-600/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-700'
            }`}>
              <p>{msg.content}</p>

              {/* Citations list if present */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-300 dark:border-slate-700 space-y-2">
                  <span className="text-xs font-semibold flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                    <BookOpen className="w-3.5 h-3.5" />
                    Verified Official Source:
                  </span>
                  {msg.citations.map((c, i) => (
                    <div key={i} className="text-xs bg-amber-500/10 p-2 rounded-lg border border-amber-500/20 text-slate-700 dark:text-slate-300">
                      <div className="font-semibold text-amber-800 dark:text-amber-300">{c.document_name} (Page {c.page_number})</div>
                      {c.section_title && <div className="text-[11px] text-slate-500 font-medium">{c.section_title}</div>}
                      <div className="italic text-[11px] mt-1 text-slate-600 dark:text-slate-400">"{c.snippet}"</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bot response feedback controls */}
              {msg.role === 'assistant' && msg.id !== 'welcome-msg' && (
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-200 dark:border-slate-700/50 pt-2">
                  <span>Was this answer helpful?</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleFeedback(msg.id!, 'helpful')}
                      className={`p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${
                        msg.feedback === 'helpful' ? 'text-emerald-500 font-bold' : ''
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleFeedback(msg.id!, 'unhelpful')}
                      className={`p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${
                        msg.feedback === 'unhelpful' ? 'text-red-500 font-bold' : ''
                      }`}
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 text-xs">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl rounded-bl-none text-slate-500 text-sm flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
              Searching official TTD knowledge base...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      <div className="py-2 overflow-x-auto flex gap-2 no-scrollbar">
        {suggestedChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/20 transition-all font-medium"
          >
            + {chip}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex gap-2 pt-1"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask any question about Tirumala (e.g. Darshan timings, ₹300 tickets, dress code)..."
          className="flex-1 px-4 py-3 rounded-xl border border-amber-500/20 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm shadow-sm"
        />
        <Button type="submit" size="md" isLoading={isLoading} className="px-6">
          <Send className="w-4 h-4 mr-1" />
          Send
        </Button>
      </form>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { apiService } from '../../lib/api-client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@ttd.gov.in');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await apiService.loginAdmin(email, password);
      router.push('/admin');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed. Please check admin credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-amber-500/5 to-slate-900/10">
      <Card className="w-full max-w-md shadow-xl border-amber-500/20">
        <CardHeader className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-amber-600 text-white mx-auto flex items-center justify-center shadow-md shadow-amber-600/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <CardTitle className="text-2xl">TTD Admin Portal Login</CardTitle>
          <CardDescription>
            Authorized access for official TTD document management & analytics
          </CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ttd.gov.in"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-amber-500/20 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-amber-500/20 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full py-2.5 font-semibold">
              Sign In to Admin Portal
            </Button>
          </form>

          <p className="text-xs text-center text-slate-400 mt-6">
            For development mode, default credentials: <br/>
            <code className="text-amber-600 dark:text-amber-400 font-mono">admin@ttd.gov.in / password123</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { FileText, UploadCloud, Trash2, CheckCircle2, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { apiService } from '../../../lib/api-client';
import { DocumentMetadata } from '../../../types';

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>('General');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchDocs = async () => {
    try {
      const res = await apiService.getDocuments();
      setDocuments(res.documents);
    } catch (e) {
      console.error("Failed to fetch documents", e);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setIsUploading(true);
    setMessage(null);

    try {
      const res = await apiService.uploadDocument(selectedFile, category);
      setMessage(res.message || "Document uploaded successfully!");
      setSelectedFile(null);
      await fetchDocs();
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Failed to upload document.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (docId: string) => {
    try {
      await apiService.deleteDocument(docId);
      await fetchDocs();
    } catch (e) {
      console.error("Delete document failed", e);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-amber-500" />
          TTD Official Document Management
        </h1>
        <p className="text-sm text-slate-400 mt-1">Upload and manage official TTD PDF guidebooks for RAG vector indexation</p>
      </div>

      {/* Upload Drag-and-Drop Area */}
      <Card className="bg-slate-900 border-amber-500/20 text-white">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-amber-500" />
            Upload Official TTD PDF Document
          </CardTitle>
        </CardHeader>
        <CardContent>
          {message && (
            <div className="mb-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs">
              {message}
            </div>
          )}

          <form onSubmit={handleUpload} className="space-y-4">
            <div className="border-2 border-dashed border-slate-700 hover:border-amber-500/50 rounded-xl p-8 text-center bg-slate-950/50 transition-colors">
              <UploadCloud className="w-10 h-10 text-amber-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-200">
                {selectedFile ? selectedFile.name : "Select or drag & drop official TTD PDF handbook"}
              </p>
              <p className="text-xs text-slate-400 mt-1">Only .PDF format files are accepted (Max size: 25MB)</p>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
                id="pdf-file-input"
              />
              <label htmlFor="pdf-file-input" className="inline-block mt-4">
                <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById('pdf-file-input')?.click()}>
                  Browse PDF File
                </Button>
              </label>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 w-full">
                <label className="block text-xs text-slate-400 mb-1">Document Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:ring-2 focus:ring-amber-500"
                >
                  <option value="General">General Guidelines</option>
                  <option value="Darshan">Darshan Rules & Quotas</option>
                  <option value="Accommodation">Accommodation & Cottage Rules</option>
                  <option value="Sevas">Daily & Weekly Sevas</option>
                  <option value="Prasadam">Annaprasadam & Laddu</option>
                </select>
              </div>

              <Button type="submit" isLoading={isUploading} disabled={!selectedFile} className="w-full sm:w-auto mt-5">
                Upload & Index PDF
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Uploaded Documents List */}
      <Card className="bg-slate-900 border-amber-500/20 text-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Indexed PDF Library ({documents.length})</CardTitle>
          <Button variant="ghost" size="sm" onClick={fetchDocs} className="text-slate-400 hover:text-white">
            <RefreshCw className="w-4 h-4 mr-1" /> Refresh List
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-300">
              <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                <tr>
                  <th className="px-4 py-3">Document Title</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Pages / Chunks</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3 font-medium text-slate-100 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                      <div>
                        <div>{doc.title}</div>
                        <div className="text-xs text-slate-500 font-mono">{doc.filename}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline">{doc.category}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {doc.total_pages} Pages / <span className="font-mono text-amber-400">{doc.total_chunks} Chunks</span>
                    </td>
                    <td className="px-4 py-3">
                      {doc.status === 'indexed' && (
                        <Badge variant="success" className="flex items-center gap-1 w-fit">
                          <CheckCircle2 className="w-3 h-3" /> Indexed
                        </Badge>
                      )}
                      {doc.status === 'pending' && (
                        <Badge variant="warning" className="flex items-center gap-1 w-fit">
                          <Clock className="w-3 h-3" /> Queued
                        </Badge>
                      )}
                      {doc.status === 'failed' && (
                        <Badge variant="info" className="flex items-center gap-1 w-fit">
                          <AlertCircle className="w-3 h-3" /> Failed
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                        title="Delete document and purge vectors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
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

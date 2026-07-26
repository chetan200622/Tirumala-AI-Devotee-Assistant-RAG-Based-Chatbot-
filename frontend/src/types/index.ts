export interface HealthStatus {
  status: string;
  app_name: string;
  version: string;
  chromadb_status: {
    status: string;
    total_vectors?: number;
    collection_name?: string;
  };
  supabase_status: {
    status: string;
    url?: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  role: 'admin' | 'devotee';
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: UserProfile;
}

export interface SourceCitation {
  document_id: string;
  document_name: string;
  page_number: number;
  section_title?: string;
  snippet: string;
}

export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: SourceCitation[];
  timestamp?: string;
  feedback?: 'helpful' | 'unhelpful';
}

export interface ChatResponse {
  response: string;
  session_id: string;
  citations: SourceCitation[];
  is_fallback: boolean;
  latency_ms: number;
}

export interface DocumentMetadata {
  id: string;
  filename: string;
  title: string;
  category: string;
  file_size_bytes: number;
  total_pages: number;
  total_chunks: number;
  status: 'pending' | 'extracting' | 'embedding' | 'indexed' | 'failed';
  created_at: string;
}

export interface DocumentListResponse {
  total_count: number;
  documents: DocumentMetadata[];
}

export interface FeedbackRequest {
  session_id?: string;
  query: string;
  response: string;
  rating: 'helpful' | 'unhelpful';
  comment?: string;
}

export interface TopQueryItem {
  query: string;
  count: number;
}

export interface AnalyticsOverview {
  total_queries: number;
  total_documents: number;
  total_chunks: number;
  helpful_ratio_percentage: number;
  fallback_queries_count: number;
  top_queries: TopQueryItem[];
}

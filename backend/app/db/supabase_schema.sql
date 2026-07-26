-- =====================================================================
-- Tirumala AI Devotee Assistant - Supabase PostgreSQL Database Schema
-- Run this script in the Supabase SQL Editor to initialize all tables
-- =====================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---------------------------------------------------------------------
-- 1. USERS TABLE
-- Stores admin users and devotee profiles (synced with Supabase Auth)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_user_id UUID UNIQUE, -- Foreign key referencing auth.users(id)
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255),
    role VARCHAR(50) NOT NULL DEFAULT 'devotee', -- 'admin' or 'devotee'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast user role lookups
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

-- ---------------------------------------------------------------------
-- 2. DOCUMENTS TABLE
-- Metadata for uploaded official TTD PDF guidelines and handbook docs
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'General', -- e.g., 'Darshan', 'Accommodation', 'Sevas', 'Rules'
    file_size_bytes BIGINT,
    storage_path TEXT NOT NULL,
    total_pages INT DEFAULT 0,
    total_chunks INT DEFAULT 0,
    status VARCHAR(50) NOT NULL DEFAULT 'pending', -- 'pending', 'extracting', 'embedding', 'indexed', 'failed'
    error_message TEXT,
    uploaded_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for filtering documents by status and category
CREATE INDEX IF NOT EXISTS idx_documents_status ON public.documents(status);
CREATE INDEX IF NOT EXISTS idx_documents_category ON public.documents(category);

-- ---------------------------------------------------------------------
-- 3. FEEDBACK TABLE
-- Devotee ratings (👍 / 👎) and qualitative feedback comments
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id VARCHAR(255),
    query TEXT NOT NULL,
    response TEXT NOT NULL,
    rating VARCHAR(10) NOT NULL, -- 'helpful' (👍) or 'unhelpful' (👎)
    comment TEXT,
    source_citations JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for analytics and feedback aggregation
CREATE INDEX IF NOT EXISTS idx_feedback_rating ON public.feedback(rating);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON public.feedback(created_at DESC);

-- ---------------------------------------------------------------------
-- 4. QUERY LOGS TABLE
-- Audit log of devotee queries, latency, retrieved context count & fallbacks
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.query_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id VARCHAR(255),
    raw_query TEXT NOT NULL,
    rewritten_query TEXT,
    response TEXT NOT NULL,
    chunks_retrieved_count INT DEFAULT 0,
    top_similarity_score FLOAT,
    is_fallback BOOLEAN DEFAULT FALSE,
    latency_ms INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for performance monitoring and top query frequency analysis
CREATE INDEX IF NOT EXISTS idx_query_logs_created_at ON public.query_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_query_logs_is_fallback ON public.query_logs(is_fallback);

-- ---------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ---------------------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.query_logs ENABLE ROW LEVEL SECURITY;

-- Allow public read access to documents metadata
CREATE POLICY "Public users can view indexed document metadata"
    ON public.documents FOR SELECT USING (status = 'indexed');

-- Allow authenticated admins full access to documents
CREATE POLICY "Admins full access to documents"
    ON public.documents FOR ALL USING (auth.role() = 'authenticated');

-- Allow anyone to submit feedback
CREATE POLICY "Anyone can submit feedback"
    ON public.feedback FOR INSERT WITH CHECK (true);

-- Allow anyone to record query logs
CREATE POLICY "Anyone can insert query logs"
    ON public.query_logs FOR INSERT WITH CHECK (true);

-- Allow admins to read feedback and query logs
CREATE POLICY "Admins can view feedback"
    ON public.feedback FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can view query logs"
    ON public.query_logs FOR SELECT USING (auth.role() = 'authenticated');

# Product Requirements Document (PRD)

## Project Title
**Tirumala AI Devotee Assistant (RAG-Based Chatbot)**  
**Document Version:** 1.1 (Enhanced Technical Specification)  
**Status:** Approved for Implementation Planning  

---

## 1. Project Overview

Build an AI-powered chatbot that assists devotees visiting Tirumala by answering their questions using **only official TTD (Tirumala Tirupati Devasthanams)** documents and knowledge base. 

The chatbot utilizes a **Retrieval-Augmented Generation (RAG)** pipeline to retrieve relevant information from indexed TTD documents before generating answers, ensuring strict factual grounding, verifiable source citations, and minimal risk of hallucination.

The architecture is designed for high scalability, low latency, and modularity, enabling seamless future expansions such as multilingual support, voice interactions, WhatsApp integration, and live queue/availability feeds.

---

## 2. Objectives & Target Audience

### Key Objectives
* **Strict Factuality:** Deliver accurate answers strictly grounded in official TTD documents.
* **Zero-Hallucination Guardrails:** Implement similarity thresholding and fallback rules to handle out-of-scope queries gracefully.
* **Superior Devotee UX:** Deliver a fast, modern, accessible, and responsive user experience on desktop and mobile.
* **Modular Engineering:** Maintain a clean separation between Frontend (Next.js), Backend (FastAPI), Vector Database (ChromaDB), Relational Storage (Supabase), and LLM Services (Gemini).

### Target Users
* **Pilgrims & Devotees:** Planning visits to Tirumala for Darshan, accommodation, and sevas.
* **First-Time Visitors:** Needing guidance on dress codes, transportation, luggage counters, and temple rules.
* **Elderly & Family Members:** Seeking straightforward answers without navigating multi-level websites.
* **Admin Staff:** Managing official PDF uploads, re-indexing vector stores, and reviewing devotee feedback.

---

## 3. Core Features (MVP)

### 3.1 Conversational AI Chat Interface
* Natural language question answering across key topics:
  * Darshan timings & ticket types (₹300 Special Entry, Sarva Darshan, SSD, Divya Darshan)
  * Accommodation booking rules & sub-offices
  * Annaprasadam timings & locations
  * Laddu prasadam rules & extra laddu quotas
  * Dress code guidelines for men, women, and children
  * Temple rules, prohibited items, & electronic device deposits
  * Free & paid luggage storage facilities
  * Parking areas & local transportation (Tirupati to Tirumala ghat roads)
  * Daily sevas, weekly sevas, & booking processes
* **Response Streaming:** Real-time token delivery using Server-Sent Events (SSE) for low latency perception.

### 3.2 Conversational Memory & Contextual Query Rewriting
* **Standalone Query Rewriter:** Before vector retrieval, a Gemini 2.5 Flash query rewriting step transforms follow-up questions using short-term conversation memory.
  * *Example:*  
    *User (Turn 1):* "Tell me about ₹300 Special Entry Darshan."  
    *User (Turn 2):* "How many laddus are provided?"  
    *Rewritten Query for ChromaDB Search:* "How many laddus are included with the ₹300 Special Entry Darshan ticket?"

### 3.3 Retrieval-Augmented Generation (RAG Pipeline)
* **Document Parsing:** Layout-aware extraction using PyMuPDF (`fitz` layout / structural block parsing) to handle formatted text, bullet lists, and tables without corrupting headers or values.
* **Semantic Chunking:** Break documents into logical semantic chunks with overlap.
* **Embeddings:** Generate vector embeddings using Gemini Embedding API (`text-embedding-004`).
* **Vector Storage:** Store and query embeddings in ChromaDB with metadata filters (`document_id`, `page_number`, `section_title`).
* **Contextual Prompting:** Inject Top-K retrieved chunks with user queries into Gemini 2.5 Flash with strict grounding instructions.

### 3.4 Verifiable Source Citation
* Every response must append interactive citation badges indicating:
  * Official Document Name (e.g., `TTD_Official_Guidelines_2024.pdf`)
  * Relevant Page Number(s) (e.g., `Page 4, Section 2.1`)
  * Expandable snippet preview of the retrieved chunk.

### 3.5 Similarity Thresholding & Graceful Fallback
* **Relevance Distance Guardrail:** If ChromaDB top-K similarity scores fall below the defined confidence threshold (e.g., cosine distance $> 0.45$), bypass LLM generation.
* **Fallback Response:**  
  *"I am sorry, but no official information on this topic was found in the indexed TTD documents. Please consult the official TTD portal (tirupatibalaji.ap.gov.in) or call TTD toll-free helpline numbers for assistance."*

### 3.6 Suggested Prompt Chips & Quick Actions
* Quick-access chips on the home screen and chat bottom-sheet:
  * 🎟️ *₹300 Darshan Rules*
  * 🛏️ *Accommodation Booking*
  * 🪔 *Annaprasadam Timings*
  * 👗 *Dress Code Rules*
  * 🛄 *Luggage & Mobile Deposit*

### 3.7 Devotee Feedback Mechanism
* Interactive **👍 Helpful** / **👎 Not Helpful** buttons on every bot message.
* Optional text comment input for negative feedback.
* Feedback saved directly to Supabase `feedback` table linked with query and response context.

---

## 4. Admin Features

### 4.1 Secure Admin Authentication & Role-Based Access (RBAC)
* Admin Login powered by Supabase Auth with JWT verification.
* Guarded backend routes (`user.role === 'admin'`) preventing unauthorized uploads or indexing.

### 4.2 Document Management & Asynchronous Indexing
* Drag-and-drop PDF Uploader supporting batch document uploads.
* **Async Processing:** Background task worker (`FastAPI BackgroundTasks`) handles PDF extraction, chunking, embedding generation, and ChromaDB insertion without blocking HTTP requests.
* Indexing Status Tracker: Shows real-time progress (`pending` → `extracting` → `embedding` → `indexed` / `failed`).

### 4.3 Supabase & ChromaDB Synchronization
* Cascade operations: Deleting a document record in Supabase automatically triggers `chroma_collection.delete(where={"document_id": doc_uuid})` to clear stale vectors.

### 4.4 Analytics & Audit Dashboard
* Overview stat cards: Total Documents, Total Chunks Indexed, Total Queries Handled, Helpful % Ratio.
* Query Audit Logs: View top searched keywords, unanswered/fallback queries, and devotee feedback logs.

---

## 5. Technical Architecture & Stack

### 5.1 Tech Stack Matrix
| Component | Technology | Description / Justification |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js 14 (App Router) | Server-side rendering, fast routing, SEO optimization |
| **Styling & UI Components** | Tailwind CSS + shadcn/ui | Modern, responsive, accessible design system |
| **Icons** | Lucide React | Clean, intuitive vector iconography |
| **Backend Framework** | FastAPI (Python 3.11+) | High performance, async support, auto OpenAPI docs |
| **LLM Inference** | Gemini 2.5 Flash | High speed, accurate instruction following, cost-effective |
| **Embedding Model** | Gemini Embedding API (`text-embedding-004`) | High quality semantic representations |
| **RAG Orchestration** | LlamaIndex / Custom Python Pipeline | Modular document loading, chunking, and query execution |
| **Vector Database** | ChromaDB (Persistent Store) | Fast local/containerized vector similarity search |
| **Relational DB & Auth** | Supabase (PostgreSQL + Auth + Storage) | User management, document metadata, audit logs, PDF storage |
| **PDF Extraction** | PyMuPDF (`fitz`) / `pymupdf4llm` | High-accuracy layout parsing and table extraction |

### 5.2 End-to-End Data Flow

```
[ Devotee User ] 
       │
       ▼ (1) Send Query / Follow-up
[ Next.js 14 Frontend ] 
       │
       ▼ (2) HTTP / Server-Sent Events (SSE) Stream
[ FastAPI Backend Engine ] 
       │
       ├─► (3) Conversational Query Rewriter (Gemini 2.5 Flash)
       │        └─► Formulates Standalone Query
       │
       ├─► (4) Vector Similarity Search (ChromaDB)
       │        ├─► Score Check (Distance <= 0.45)
       │        └─► Top-K Chunks Retrieved (with Page & Doc Metadata)
       │
       ├─► (5) Grounded Prompt Construction + Guardrails
       │
       ├─► (6) Streaming LLM Response (Gemini 2.5 Flash)
       │
       └─► (7) Save Query Log to Supabase PostgreSQL
       │
       ▼
[ Next.js UI Renders Streamed Response + Interactive Source Citation Badges ]
```

---

## 6. Detailed Project Structure

```
Tirumula_Chatbot/
├── backend/                        # FastAPI Backend Application
│   ├── app/
│   │   ├── api/
│   │   │   ├── v1/
│   │   │   │   ├── auth.py          # Admin Authentication & Token Verification
│   │   │   │   ├── chat.py          # RAG Chat & Streaming (SSE) Endpoints
│   │   │   │   ├── documents.py     # PDF Upload, Delete & Re-index Endpoints
│   │   │   │   ├── feedback.py      # User Feedback (👍/👎) Endpoints
│   │   │   │   └── analytics.py     # Admin Dashboard Analytics Endpoints
│   │   ├── core/
│   │   │   ├── config.py        # Environment settings & secrets validator
│   │   │   └── security.py      # JWT & Supabase Role Guard
│   │   ├── db/
│   │   │   ├── chroma.py        # ChromaDB persistent client manager
│   │   │   └── supabase.py      # Supabase Client connection manager
│   │   ├── rag/
│   │   │   ├── document_loader.py # PyMuPDF parsing & semantic chunker
│   │   │   ├── embeddings.py    # Gemini Embedding API wrapper
│   │   │   ├── rewriter.py      # Contextual standalone query generator
│   │   │   └── pipeline.py      # Core retrieval & response generation pipeline
│   │   └── main.py              # FastAPI entrypoint & CORS middleware
│   ├── data/                        # ChromaDB persistent vector database storage
│   ├── requirements.txt             # Backend Python dependencies
│   └── .env.example                 # Backend Environment configuration template
│
├── frontend/                       # Next.js 14 Frontend Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx             # Devotee Landing & Welcome Screen
│   │   │   ├── chat/page.tsx        # Main Interactive AI Chat Experience
│   │   │   ├── login/page.tsx       # Admin Authentication Screen
│   │   │   └── admin/               # Admin Portal Pages
│   │   │       ├── page.tsx         # Analytics & Usage Overview
│   │   │       ├── documents/       # PDF Management & Upload Tracker
│   │   │       └── feedback/        # Devotee Feedback Explorer
│   │   ├── components/
│   │   │   ├── chat/                # Chat Window, Message Bubble, Citation Accordion, Quick Chips
│   │   │   ├── admin/               # PDF Drag-Drop, Indexing Progress, Analytics Stat Cards
│   │   │   ├── ui/                  # shadcn/ui components (Dialog, Button, Card, Badge, Toast)
│   │   │   └── navbar.tsx           # Header Navigation bar with Mode Toggle
│   │   ├── lib/
│   │   │   ├── api-client.ts        # Axios/Fetch wrapper for FastAPI Backend
│   │   │   └── supabase-client.ts   # Supabase browser client
│   │   └── types/                   # TypeScript Type definitions
│   ├── package.json
│   └── .env.local.example           # Frontend Environment configuration template
└── PRD.md                           # Master Product Requirements Document
```

---

## 7. Non-Functional Requirements

* **Performance & Latency:**
  * Vector search duration $< 150\text{ms}$.
  * Initial token response time (Time-To-First-Token) $< 1.2\text{s}$ using SSE streaming.
* **Security & Compliance:**
  * API key masking for Gemini and Supabase keys.
  * Role-Based Access Control (RBAC) on all Admin API endpoints.
  * CORS restricted strictly to allowed frontend domains.
* **Reliability & Grounding:**
  * Zero unauthorized internet searching; knowledge strictly constrained to TTD vector index.
  * Graceful network retry mechanisms for vector DB and LLM calls.
* **Responsiveness & Accessibility:**
  * Fully responsive mobile-first UI tailored for all screen dimensions.
  * High readability contrast and clear visual touch targets for elderly devotees.

---

## 8. Proposed Phase-Wise Execution Plan

* **Phase 1: Project Scaffolding & Environment Setup**
  * Initialize Next.js 14 frontend project with Tailwind CSS & shadcn/ui.
  * Initialize FastAPI backend project with directory structure and dependency configurations.
  * Setup Supabase Database tables, Storage Bucket (`ttd-documents`), and Auth settings.

* **Phase 2: RAG Pipeline Development (Core Engine)**
  * Implement PyMuPDF layout-aware document loader & chunker.
  * Configure Gemini Embedding API & persistent ChromaDB manager.
  * Build the Contextual Query Rewriter and RAG Pipeline with score-based Fallback logic.

* **Phase 3: Devotee Chat Interface & Streaming API**
  * Build FastAPI Server-Sent Events (SSE) streaming chat endpoint.
  * Develop Next.js Chat UI with message bubbles, typing indicators, suggested quick chips, and source citation components.

* **Phase 4: Admin Portal & Document Management**
  * Build Admin Login using Supabase Auth.
  * Implement Drag-and-Drop PDF uploader with asynchronous background indexing.
  * Implement Supabase-ChromaDB sync for document deletion and re-indexing.

* **Phase 5: Analytics & Feedback Integration**
  * Build devotee 👍 / 👎 feedback system tied to query sessions.
  * Build Admin Analytics Dashboard displaying stats, search logs, and feedback lists.

* **Phase 6: End-to-End Testing, Polish & Verification**
  * Benchmark RAG accuracy against official TTD test questions.
  * Perform mobile responsiveness, latency, and edge-case verification.

---

## 9. Future Expansion Roadmap (Post-MVP)

* **Multilingual RAG Engine:** Support for Telugu, Hindi, Tamil, Kannada, and English queries and answers.
* **Voice Assistance:** Speech-to-Text query input and Text-to-Speech audio response playback for elderly devotees.
* **Omnichannel Bots:** Integration with WhatsApp Business API and Telegram Bot API.
* **Real-time Live Feeds:** Integration with TTD live queue status, ticket quota notifications, and weather updates.

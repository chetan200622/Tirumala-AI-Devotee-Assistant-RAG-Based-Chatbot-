import uuid
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException, status
from app.schemas.documents import DocumentListResponse, DocumentUploadResponse, DocumentMetadata
from app.core.security import get_current_admin_user

router = APIRouter()

# Initial mock document collection for Phase 1 testing
MOCK_DOCUMENTS = [
    DocumentMetadata(
        id="doc_001",
        filename="TTD_General_Rules_2024.pdf",
        title="TTD General Guidelines & Temple Rules 2024",
        category="Rules",
        file_size_bytes=1048576,
        total_pages=15,
        total_chunks=62,
        status="indexed",
        created_at="2026-07-20T10:00:00Z"
    ),
    DocumentMetadata(
        id="doc_002",
        filename="Special_Entry_Darshan_Manual.pdf",
        title="₹300 Special Entry Darshan Manual",
        category="Darshan",
        file_size_bytes=2097152,
        total_pages=8,
        total_chunks=34,
        status="indexed",
        created_at="2026-07-22T14:30:00Z"
    )
]

@router.get("/documents", response_model=DocumentListResponse, tags=["Document Management"])
async def list_documents():
    """
    Returns the list of uploaded official TTD PDF documents and indexing statuses.
    """
    return DocumentListResponse(
        total_count=len(MOCK_DOCUMENTS),
        documents=MOCK_DOCUMENTS
    )

@router.post("/documents/upload", response_model=DocumentUploadResponse, tags=["Document Management"])
async def upload_document(
    file: UploadFile = File(...),
    category: str = Form("General"),
    admin_user: dict = Depends(get_current_admin_user)
):
    """
    Protected Admin endpoint to upload new TTD official PDF documents.
    In Phase 1, validates file format and returns queued indexing status.
    """
    if not file.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file format. Only PDF files are supported."
        )

    doc_id = f"doc_{uuid.uuid4().hex[:8]}"
    new_doc = DocumentMetadata(
        id=doc_id,
        filename=file.filename,
        title=file.filename.replace(".pdf", "").replace("_", " "),
        category=category,
        file_size_bytes=file.size or 512000,
        total_pages=1,
        total_chunks=0,
        status="pending",
        created_at="2026-07-25T20:30:00Z"
    )
    MOCK_DOCUMENTS.append(new_doc)

    return DocumentUploadResponse(
        message="PDF uploaded successfully and queued for background indexing.",
        document=new_doc
    )

@router.delete("/documents/{document_id}", tags=["Document Management"])
async def delete_document(
    document_id: str,
    admin_user: dict = Depends(get_current_admin_user)
):
    """
    Protected Admin endpoint to delete a document and purge vectors.
    """
    global MOCK_DOCUMENTS
    MOCK_DOCUMENTS = [d for d in MOCK_DOCUMENTS if d.id != document_id]
    return {"message": f"Document '{document_id}' successfully removed."}

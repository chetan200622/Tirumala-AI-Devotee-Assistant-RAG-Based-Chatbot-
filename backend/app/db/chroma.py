import logging
from pathlib import Path
from typing import Optional
import chromadb
from chromadb.config import Settings as ChromaSettings
from app.core.config import settings

logger = logging.getLogger(__name__)

class ChromaDBManager:
    """
    Persistent ChromaDB vector client and collection manager.
    Handles directory normalization on Windows and collection initialization.
    """
    _instance: Optional["ChromaDBManager"] = None
    client: Optional[chromadb.ClientAPI] = None
    collection: Optional[chromadb.Collection] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ChromaDBManager, cls).__new__(cls)
        return cls._instance

    def initialize(self):
        """Initializes the persistent ChromaDB client connection."""
        try:
            # Resolve absolute path for Windows compatibility
            db_path = Path(settings.CHROMA_DB_PATH).resolve()
            db_path.mkdir(parents=True, exist_ok=True)
            
            logger.info(f"Initializing persistent ChromaDB client at: {db_path}")
            
            self.client = chromadb.PersistentClient(
                path=str(db_path),
                settings=ChromaSettings(
                    anonymized_telemetry=False,
                    allow_reset=True
                )
            )
            
            self.collection = self.client.get_or_create_collection(
                name=settings.CHROMA_COLLECTION_NAME,
                metadata={"description": "Official TTD Devotee Guidelines Vector Store"}
            )
            
            logger.info(
                f"Successfully connected to ChromaDB collection '{settings.CHROMA_COLLECTION_NAME}'. "
                f"Current item count: {self.collection.count()}"
            )
            return True
        except Exception as e:
            logger.error(f"Failed to initialize ChromaDB connection: {str(e)}", exc_info=True)
            # Create a lightweight fallback in-memory client if persistent client fails
            try:
                self.client = chromadb.Client()
                self.collection = self.client.get_or_create_collection(name=settings.CHROMA_COLLECTION_NAME)
                logger.warning("Fallback: Using in-memory ChromaDB client.")
                return True
            except Exception as fallback_err:
                logger.error(f"ChromaDB fallback failed: {str(fallback_err)}")
                return False

    def get_collection(self) -> Optional[chromadb.Collection]:
        if self.collection is None:
            self.initialize()
        return self.collection

    def health_check(self) -> dict:
        """Returns connection health and vector counts."""
        try:
            coll = self.get_collection()
            if coll is not None:
                return {
                    "status": "healthy",
                    "collection_name": settings.CHROMA_COLLECTION_NAME,
                    "total_vectors": coll.count(),
                    "storage_path": str(Path(settings.CHROMA_DB_PATH).resolve())
                }
        except Exception as e:
            return {"status": "unhealthy", "error": str(e)}
        return {"status": "uninitialized"}

chroma_manager = ChromaDBManager()

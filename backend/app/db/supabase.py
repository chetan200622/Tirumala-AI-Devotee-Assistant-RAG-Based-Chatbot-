import logging
from typing import Optional, Any
from supabase import create_client, Client
from app.core.config import settings

logger = logging.getLogger(__name__)

class SupabaseManager:
    """
    Supabase Client initializer for PostgreSQL database, Auth, and Storage buckets.
    Includes mock fallback responses for local development when credentials are placeholders.
    """
    _client: Optional[Client] = None

    @classmethod
    def get_client(cls) -> Optional[Client]:
        if cls._client is None:
            try:
                if not settings.SUPABASE_URL.startswith("https://placeholder"):
                    cls._client = create_client(
                        settings.SUPABASE_URL,
                        settings.SUPABASE_SERVICE_ROLE_KEY or settings.SUPABASE_ANON_KEY
                    )
                    logger.info("Successfully initialized Supabase Client.")
                else:
                    logger.warning("Supabase URL is placeholder. Database calls will use development mock storage.")
            except Exception as e:
                logger.error(f"Failed to initialize Supabase client: {str(e)}")
        return cls._client

    @classmethod
    def health_check(cls) -> dict:
        client = cls.get_client()
        if client:
            return {"status": "connected", "url": settings.SUPABASE_URL}
        return {"status": "configured_as_mock_dev", "url": settings.SUPABASE_URL}

supabase_manager = SupabaseManager()

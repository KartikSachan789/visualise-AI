# main.py
# FastAPI application factory.
# This is the entry point: `uvicorn app.main:app --reload`

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes.analyze import router as analyze_router

# Configure structured logging for the whole app
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s — %(message)s",
)

logger = logging.getLogger(__name__)


def create_app() -> FastAPI:
    """
    Build and configure the FastAPI application.
    Using a factory function makes it easy to create test instances.
    """
    app = FastAPI(
        title=settings.app_title,
        version=settings.app_version,
        description=(
            "Converts arbitrary user content into structured diagram schemas "
            "using a multi-stage Gemini AI pipeline."
        ),
        docs_url="/docs",    # Swagger UI
        redoc_url="/redoc",  # ReDoc UI
    )

    # CORS — allow frontend to call the API from any origin (restrict in production)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Register routes
    app.include_router(analyze_router, prefix="/api/v1", tags=["Diagram Generation"])

    @app.get("/health", tags=["Health"])
    async def health_check() -> dict:
        """Simple health check endpoint for load balancers / monitoring."""
        return {"status": "ok", "version": settings.app_version}

    logger.info("App created: %s v%s", settings.app_title, settings.app_version)
    return app


# The `app` object Uvicorn uses
app = create_app()

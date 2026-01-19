import os
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./dev.db")
    JWT_SECRET: str = os.getenv("JWT_SECRET", "dev")
    READINESS_THRESHOLD: float = float(os.getenv("READINESS_THRESHOLD", 0.78))

settings = Settings()

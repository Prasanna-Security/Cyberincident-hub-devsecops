
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Find the main project directory
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Store the SQLite database inside the root database folder
DB_PATH = PROJECT_ROOT / "database" / "cyberincident.db"

DATABASE_URL = f"sqlite:///{DB_PATH.as_posix()}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()
    
import os
import secrets
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

os.environ["PYTHON_DOTENV_DISABLED"] = "1"
os.environ["JWT_SECRET_KEY"] = secrets.token_urlsafe(48)
os.environ["JWT_ALGORITHM"] = "HS256"
os.environ["ACCESS_TOKEN_EXPIRE_MINUTES"] = "30"

BACKEND_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_ROOT))

import database
import main
from database import Base


@pytest.fixture
def auth_test_environment(monkeypatch):
    engine = create_engine(
        "sqlite+pysqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    test_session_local = sessionmaker(
        autocommit=False,
        autoflush=False,
        bind=engine,
    )

    monkeypatch.setattr(main, "SessionLocal", test_session_local)
    monkeypatch.setattr(database, "SessionLocal", test_session_local)
    main.limiter._storage.reset()

    try:
        with TestClient(main.app) as client:
            yield SimpleNamespace(
                client=client,
                session_local=test_session_local,
            )
    finally:
        main.limiter._storage.reset()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()

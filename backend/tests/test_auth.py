from datetime import datetime, timedelta, timezone
import secrets

import jwt
import pytest

import main
from models import User


def synthetic_password(length=32):
    return secrets.token_urlsafe(length)[:length]


def create_user(auth_test_environment, username, role="user", password=None):
    password = password or synthetic_password()
    with auth_test_environment.session_local() as db:
        user = User(
            username=username,
            hashed_password=main.password_hash.hash(password),
            role=role,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user.id


def token_for(user_id, role="user", *, key=None, algorithm=None, expires_at=None):
    payload = {
        "sub": str(user_id),
        "role": role,
        "exp": expires_at or datetime.now(timezone.utc) + timedelta(minutes=5),
    }
    return jwt.encode(
        payload,
        key or main.SECRET_KEY,
        algorithm=algorithm or main.ALGORITHM,
    )


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


def test_registration_assigns_user_role_and_ignores_client_role(auth_test_environment):
    password = synthetic_password()
    response = auth_test_environment.client.post(
        "/register",
        json={
            "username": "registered-user",
            "password": password,
            "role": "admin",
            "user_id": 999,
            "author_id": 999,
        },
    )

    assert response.status_code == 201
    assert response.json()["user_id"] != 999
    with auth_test_environment.session_local() as db:
        user = db.query(User).filter_by(username="registered-user").one()
        assert user.role == "user"
        assert user.hashed_password != password
        assert user.hashed_password.startswith("$argon2")
        assert main.password_hash.verify(password, user.hashed_password)


def test_registration_rejects_duplicate_username(auth_test_environment):
    client = auth_test_environment.client
    payload = {"username": "duplicate-user", "password": synthetic_password()}

    assert client.post("/register", json=payload).status_code == 201
    assert client.post("/register", json=payload).status_code == 409


@pytest.mark.parametrize("password_length", [0, 11, 129])
def test_registration_rejects_password_outside_length_policy(
    auth_test_environment,
    password_length,
):
    password = synthetic_password(password_length)
    response = auth_test_environment.client.post(
        "/register",
        json={"username": f"invalid-password-{password_length}", "password": password},
    )

    assert response.status_code == 422


@pytest.mark.parametrize("password_length", [12, 128])
def test_registration_accepts_password_length_boundaries(
    auth_test_environment,
    password_length,
):
    response = auth_test_environment.client.post(
        "/register",
        json={
            "username": f"boundary-password-{password_length}",
            "password": synthetic_password(password_length),
        },
    )

    assert response.status_code == 201


def test_login_verifies_argon2_hash_and_returns_usable_token(auth_test_environment):
    client = auth_test_environment.client
    password = synthetic_password()
    create_user(auth_test_environment, "login-admin", role="admin", password=password)

    with auth_test_environment.session_local() as db:
        user = db.query(User).filter_by(username="login-admin").one()
        assert user.hashed_password.startswith("$argon2")
        assert main.password_hash.verify(password, user.hashed_password)

    response = client.post(
        "/login",
        json={"username": "login-admin", "password": password},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    token_payload = jwt.decode(
        body["access_token"],
        main.SECRET_KEY,
        algorithms=[main.ALGORITHM],
    )
    assert token_payload["exp"] > datetime.now(timezone.utc).timestamp()
    dashboard = client.get(
        "/admin/dashboard",
        headers=bearer(body["access_token"]),
    )
    assert dashboard.status_code == 200
    assert dashboard.json()["username"] == "login-admin"


def test_existing_long_password_can_still_login(auth_test_environment):
    client = auth_test_environment.client
    password = synthetic_password(129)
    create_user(auth_test_environment, "existing-long-password", password=password)

    response = client.post(
        "/login",
        json={"username": "existing-long-password", "password": password},
    )

    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"


def test_login_failure_does_not_disclose_username_existence(auth_test_environment):
    client = auth_test_environment.client
    create_user(auth_test_environment, "known-login-user")
    invalid_password = synthetic_password()

    unknown = client.post(
        "/login",
        json={"username": "unknown-login-user", "password": invalid_password},
    )
    incorrect_password = client.post(
        "/login",
        json={"username": "known-login-user", "password": invalid_password},
    )

    assert unknown.status_code == incorrect_password.status_code == 401
    assert unknown.json()["detail"] == incorrect_password.json()["detail"]


def test_admin_endpoint_denies_anonymous_and_normal_users(auth_test_environment):
    client = auth_test_environment.client
    normal_user_id = create_user(auth_test_environment, "ordinary-user")

    anonymous_response = client.get("/admin/dashboard")
    normal_user_response = client.get(
        "/admin/dashboard",
        headers=bearer(token_for(normal_user_id)),
    )

    assert anonymous_response.status_code in (401, 403)
    assert normal_user_response.status_code == 403


def test_admin_endpoint_uses_database_role_not_token_role(auth_test_environment):
    client = auth_test_environment.client
    normal_user_id = create_user(auth_test_environment, "role-claim-user")

    response = client.get(
        "/admin/dashboard",
        headers=bearer(token_for(normal_user_id, role="admin")),
    )

    assert response.status_code == 403


def test_admin_endpoint_allows_database_admin(auth_test_environment):
    client = auth_test_environment.client
    admin_id = create_user(auth_test_environment, "database-admin", role="admin")

    response = client.get(
        "/admin/dashboard",
        headers=bearer(token_for(admin_id, role="user")),
    )

    assert response.status_code == 200
    assert response.json() == {
        "message": "Welcome to the Admin Dashboard!",
        "username": "database-admin",
        "role": "admin",
    }


@pytest.mark.parametrize("token_kind", ["expired", "wrong_signature", "wrong_algorithm", "malformed"])
def test_invalid_jwts_are_rejected_without_database_identity(
    auth_test_environment,
    token_kind,
):
    if token_kind == "expired":
        token = token_for(
            1,
            expires_at=datetime.now(timezone.utc) - timedelta(minutes=1),
        )
    elif token_kind == "wrong_signature":
        token = token_for(1, key=secrets.token_urlsafe(48))
    elif token_kind == "wrong_algorithm":
        token = token_for(1, algorithm="HS512")
    else:
        token = "not-a-valid-jwt"

    response = auth_test_environment.client.get(
        "/admin/dashboard",
        headers=bearer(token),
    )

    assert response.status_code == 401


def test_jwt_subject_must_resolve_to_an_existing_user(auth_test_environment):
    response = auth_test_environment.client.get(
        "/admin/dashboard",
        headers=bearer(token_for(987654321, role="admin")),
    )

    assert response.status_code == 401


def test_anonymous_write_attempt_is_rejected(auth_test_environment):
    response = auth_test_environment.client.post(
        "/admin/dashboard",
        json={"role": "admin"},
    )

    assert response.status_code in (401, 403, 405)


def test_registration_is_rate_limited(auth_test_environment):
    client = auth_test_environment.client
    payload = {
        "username": "registration-rate-test",
        "password": synthetic_password(),
    }

    responses = [client.post("/register", json=payload) for _ in range(6)]

    assert all(response.status_code != 429 for response in responses[:5])
    assert responses[-1].status_code == 429


def test_login_rate_limit_blocks_sixth_attempt(auth_test_environment):
    client = auth_test_environment.client
    responses = [
        client.post(
            "/login",
            json={"username": "missing-login-user", "password": synthetic_password()},
        )
        for _ in range(6)
    ]

    assert [response.status_code for response in responses[:5]] == [401] * 5
    assert responses[5].status_code == 429


def test_local_app_does_not_add_cors_allow_origin(auth_test_environment):
    response = auth_test_environment.client.options(
        "/register",
        headers={
            "Origin": "https://untrusted.example",
            "Access-Control-Request-Method": "POST",
        },
    )

    assert response.status_code == 405
    assert "access-control-allow-origin" not in response.headers


def test_comments_write_route_is_not_implemented(auth_test_environment):
    response = auth_test_environment.client.post(
        "/comments",
        json={"body": "synthetic test comment", "author_id": 987654321},
    )

    assert response.status_code == 404

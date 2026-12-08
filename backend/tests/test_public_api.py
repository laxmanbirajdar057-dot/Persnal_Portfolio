"""Public status and portfolio contact API regression tests."""
import os
import uuid

import requests


BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")


def test_api_root_and_status_crud_shape():
    root = requests.get(f"{BASE_URL}/api/", timeout=15)
    assert root.status_code == 200
    assert root.json().get("message") == "Hello World"

    client_name = f"TEST_{uuid.uuid4().hex[:8]}"
    created = requests.post(f"{BASE_URL}/api/status", json={"client_name": client_name}, timeout=15)
    assert created.status_code == 200
    payload = created.json()
    assert payload["client_name"] == client_name
    assert isinstance(payload["id"], str)

    listed = requests.get(f"{BASE_URL}/api/status?limit=100", timeout=15)
    assert listed.status_code == 200
    assert any(item["id"] == payload["id"] and item["client_name"] == client_name for item in listed.json())


def test_contact_create_persists_shape():
    payload = {
        "name": "TEST_Portfolio Visitor",
        "email": "test-portfolio@example.com",
        "subject": "TEST_Contact check",
        "message": "TEST_Verifying the public contact channel persists messages.",
    }
    response = requests.post(f"{BASE_URL}/api/contact", json=payload, timeout=15)
    assert response.status_code == 200
    body = response.json()
    assert body["name"] == payload["name"]
    assert body["email"] == payload["email"]
    assert isinstance(body["id"], str)
    assert "created_at" in body


def test_contact_rejects_short_required_fields():
    response = requests.post(
        f"{BASE_URL}/api/contact",
        json={"name": "x", "email": "bad", "subject": "x", "message": "short"},
        timeout=15,
    )
    assert response.status_code == 422
    assert "detail" in response.json()
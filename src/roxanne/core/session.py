"""Session management for user state persistence."""

import json
import uuid
from datetime import datetime
from pathlib import Path
from typing import Any

from roxanne.models.schemas import MoodType, RelationshipState


class SessionManager:
    """Manages user sessions and state persistence."""

    def __init__(self, storage_dir: Path | None = None) -> None:
        """Initialize session manager."""
        self.storage_dir = storage_dir or Path("data/sessions")
        self.storage_dir.mkdir(parents=True, exist_ok=True)
        self._cache: dict[str, RelationshipState] = {}

    def _get_session_file(self, session_id: str) -> Path:
        """Get file path for a session."""
        return self.storage_dir / f"{session_id}.json"

    def create_session(self) -> str:
        """Create a new session and return session ID."""
        session_id = str(uuid.uuid4())
        state = RelationshipState()
        self.save_state(session_id, state)
        return session_id

    def get_state(self, session_id: str) -> RelationshipState:
        """Get relationship state for a session."""
        # Check cache first
        if session_id in self._cache:
            return self._cache[session_id]

        # Load from disk
        session_file = self._get_session_file(session_id)
        if session_file.exists():
            try:
                with session_file.open("r", encoding="utf-8") as f:
                    data = json.load(f)
                    # Convert datetime strings back to datetime objects
                    if data.get("last_visit"):
                        data["last_visit"] = datetime.fromisoformat(data["last_visit"])
                    state = RelationshipState(**data)
                    self._cache[session_id] = state
                    return state
            except (json.JSONDecodeError, ValueError):
                # Corrupted file, create new state
                pass

        # Create new state if not found
        state = RelationshipState()
        self._cache[session_id] = state
        return state

    def save_state(self, session_id: str, state: RelationshipState) -> None:
        """Save relationship state for a session."""
        self._cache[session_id] = state

        # Save to disk
        session_file = self._get_session_file(session_id)
        data = state.model_dump(mode="json")

        # Convert datetime to ISO format string
        if isinstance(data.get("last_visit"), datetime):
            data["last_visit"] = data["last_visit"].isoformat()

        with session_file.open("w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

    def delete_session(self, session_id: str) -> None:
        """Delete a session."""
        # Remove from cache
        self._cache.pop(session_id, None)

        # Remove file
        session_file = self._get_session_file(session_id)
        if session_file.exists():
            session_file.unlink()

    def get_days_since_last_visit(self, state: RelationshipState) -> int:
        """Calculate days since last visit."""
        if not state.last_visit:
            return 0

        delta = datetime.now() - state.last_visit
        return delta.days

    def update_last_visit(self, state: RelationshipState) -> RelationshipState:
        """Update last visit timestamp."""
        state.last_visit = datetime.now()
        return state

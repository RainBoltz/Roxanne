"""Pydantic schemas for API requests and responses."""

from datetime import datetime
from enum import Enum

from pydantic import BaseModel, Field


class MoodType(str, Enum):
    """Available mood types for Roxanne."""

    HAPPY = "happy"
    EXCITED = "excited"
    SHY = "shy"
    PLAYFUL = "playful"
    SAD = "sad"
    ANGRY = "angry"
    LOVING = "loving"
    THOUGHTFUL = "thoughtful"


class RelationshipStage(str, Enum):
    """Relationship progression stages."""

    STRANGER = "stranger"  # 0-19%
    FRIEND = "friend"  # 20-39%
    CLOSE = "close"  # 40-59%
    LOVE = "love"  # 60-79%
    SOULMATE = "soulmate"  # 80-100%


class MessageRequest(BaseModel):
    """Request model for sending a message."""

    message: str = Field(..., min_length=1, max_length=500)
    session_id: str | None = None


class Achievement(BaseModel):
    """Achievement model."""

    id: str
    name: str
    description: str
    unlocked_at: datetime | None = None


class RelationshipState(BaseModel):
    """Current relationship state."""

    level: int = Field(default=0, ge=0, le=100)
    mood: MoodType = MoodType.HAPPY
    stage: RelationshipStage = RelationshipStage.STRANGER
    user_name: str | None = None
    message_count: int = 0
    last_visit: datetime | None = None
    achievements: list[str] = Field(default_factory=list)


class QuickReply(BaseModel):
    """Quick reply suggestion."""

    text: str
    category: str | None = None


class MessageResponse(BaseModel):
    """Response model for a message."""

    reply: str
    mood: MoodType
    affection_delta: float = 0.0
    new_achievements: list[str] = Field(default_factory=list)
    quick_replies: list[QuickReply] = Field(default_factory=list)
    typing_delay: float = 1.5  # seconds


class RelationshipResponse(BaseModel):
    """Response model for relationship state."""

    relationship: RelationshipState
    mood_emoji: str
    stage_description: str


class HealthResponse(BaseModel):
    """Health check response."""

    status: str
    version: str
    timestamp: datetime

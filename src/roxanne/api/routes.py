"""API routes for Roxanne chatbot."""

import random
from datetime import datetime

from fastapi import APIRouter, HTTPException

from roxanne.core.conversation import ConversationEngine
from roxanne.core.relationship import RelationshipManager
from roxanne.core.session import SessionManager
from roxanne.models.schemas import (
    HealthResponse,
    MessageRequest,
    MessageResponse,
    MoodType,
    RelationshipResponse,
)

# Initialize managers
session_manager = SessionManager()
conversation_engine = ConversationEngine()
relationship_manager = RelationshipManager()

# Create router
router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        version="2.0.0",
        timestamp=datetime.now(),
    )


@router.post("/session", response_model=dict[str, str])
async def create_session() -> dict[str, str]:
    """Create a new chat session."""
    session_id = session_manager.create_session()
    return {"session_id": session_id}


@router.get("/session/{session_id}/state", response_model=RelationshipResponse)
async def get_relationship_state(session_id: str) -> RelationshipResponse:
    """Get current relationship state for a session."""
    state = session_manager.get_state(session_id)

    return RelationshipResponse(
        relationship=state,
        mood_emoji=conversation_engine.get_mood_emoji(state.mood),
        stage_description=relationship_manager.get_stage_description(state.stage),
    )


@router.post("/chat", response_model=MessageResponse)
async def send_message(request: MessageRequest) -> MessageResponse:
    """Send a message and get Roxanne's response."""
    # Get or create session
    session_id = request.session_id
    if not session_id:
        session_id = session_manager.create_session()

    # Get current state
    state = session_manager.get_state(session_id)

    # Increment message count
    state.message_count += 1

    # Check for name extraction
    extracted_name = relationship_manager.extract_user_name(
        request.message, state.user_name
    )
    if extracted_name:
        state.user_name = extracted_name

    # Generate reply
    reply_text = conversation_engine.get_reply(request.message)

    # If user introduced themselves, personalize the reply
    if extracted_name and not state.user_name:
        reply_text = f"{extracted_name}...好好聽的名字💕 我會記住的！"

    # Detect and update mood
    new_mood = conversation_engine.detect_mood_from_message(request.message)
    state.mood = new_mood

    # Calculate affection change
    affection_delta = conversation_engine.calculate_affection_delta(request.message)

    # Update affection
    state = relationship_manager.update_affection(state, affection_delta)

    # Check for achievements
    new_achievements = relationship_manager.check_achievements(state, request.message)

    # Get quick replies
    quick_replies = conversation_engine.get_quick_replies(
        request.message, state.message_count
    )

    # Update last visit
    state = session_manager.update_last_visit(state)

    # Save state
    session_manager.save_state(session_id, state)

    # Random typing delay (1-2.5 seconds)
    typing_delay = 1.0 + random.random() * 1.5

    return MessageResponse(
        reply=reply_text,
        mood=new_mood,
        affection_delta=affection_delta,
        new_achievements=new_achievements,
        quick_replies=quick_replies,
        typing_delay=typing_delay,
    )


@router.get("/session/{session_id}/greeting")
async def get_greeting(session_id: str) -> dict[str, Any]:
    """Get personalized greeting for a session."""
    state = session_manager.get_state(session_id)

    messages: list[str] = []

    # Check if returning visitor
    days_away = session_manager.get_days_since_last_visit(state)

    if state.last_visit is None:
        # First time visitor
        time_greeting = conversation_engine.get_time_greeting()
        messages.append(time_greeting)
        messages.append("我是Roxanne，很高興認識你~💕")
        messages.append("你可以叫我Roxy喔😊 我們可以聊聊天、分享心情，或是做任何你想做的事！")

        quick_replies = [
            {"text": "你好", "category": "greeting"},
            {"text": "我叫...", "category": "introduction"},
            {"text": "你幾歲", "category": "question"},
        ]
    else:
        # Returning visitor
        if days_away == 0:
            messages.append("又回來了呀~想我了嗎？💕")
        elif days_away == 1:
            messages.append("好久不見！昨天都沒來找我...🥺")
            state.mood = MoodType.SHY
        elif days_away > 1:
            messages.append(
                relationship_manager.get_returning_visitor_message(days_away)
            )
            state.mood = MoodType.SAD
            messages.append("但是現在見到你我好開心！💕")
            state.mood = MoodType.EXCITED

        quick_replies = conversation_engine.get_quick_replies("", state.message_count)

    # Update last visit
    state = session_manager.update_last_visit(state)
    session_manager.save_state(session_id, state)

    return {
        "messages": messages,
        "quick_replies": [qr.model_dump() for qr in quick_replies],
        "mood": state.mood.value,
        "mood_emoji": conversation_engine.get_mood_emoji(state.mood),
    }


@router.delete("/session/{session_id}")
async def delete_session(session_id: str) -> dict[str, str]:
    """Delete a chat session."""
    session_manager.delete_session(session_id)
    return {"status": "deleted", "session_id": session_id}


@router.get("/achievements")
async def get_all_achievements() -> dict[str, Any]:
    """Get list of all available achievements."""
    return {
        "achievements": [
            {"id": aid, **data}
            for aid, data in relationship_manager.ACHIEVEMENTS.items()
        ]
    }

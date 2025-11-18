"""Tests for conversation engine."""

import pytest

from roxanne.core.conversation import ConversationEngine
from roxanne.models.schemas import MoodType


class TestConversationEngine:
    """Test conversation engine functionality."""

    def test_get_reply_with_keyword(self) -> None:
        """Test getting reply for known keyword."""
        engine = ConversationEngine()
        reply = engine.get_reply("你好")
        assert reply is not None
        assert len(reply) > 0

    def test_get_reply_random(self) -> None:
        """Test getting random reply for unknown message."""
        engine = ConversationEngine()
        reply = engine.get_reply("random unknown message xyz123")
        assert reply is not None
        assert len(reply) > 0

    def test_detect_mood_love(self) -> None:
        """Test mood detection for love-related messages."""
        engine = ConversationEngine()
        mood = engine.detect_mood_from_message("我愛你")
        assert mood == MoodType.LOVING

    def test_detect_mood_sad(self) -> None:
        """Test mood detection for sad messages."""
        engine = ConversationEngine()
        mood = engine.detect_mood_from_message("我好難過")
        assert mood == MoodType.SAD

    def test_detect_mood_happy(self) -> None:
        """Test mood detection for happy messages."""
        engine = ConversationEngine()
        mood = engine.detect_mood_from_message("我很開心")
        assert mood == MoodType.EXCITED

    def test_get_mood_emoji(self) -> None:
        """Test getting emoji for mood."""
        engine = ConversationEngine()
        emoji = engine.get_mood_emoji(MoodType.HAPPY)
        assert emoji == "😊"

    def test_get_time_category(self) -> None:
        """Test time category detection."""
        engine = ConversationEngine()
        category = engine.get_time_category()
        assert category in ["morning", "afternoon", "evening", "night"]

    def test_get_time_greeting(self) -> None:
        """Test getting time-appropriate greeting."""
        engine = ConversationEngine()
        greeting = engine.get_time_greeting()
        assert greeting is not None
        assert len(greeting) > 0

    def test_calculate_affection_delta(self) -> None:
        """Test affection calculation."""
        engine = ConversationEngine()

        # Base affection
        delta = engine.calculate_affection_delta("隨便說說")
        assert delta == 0.5

        # Love message
        delta = engine.calculate_affection_delta("我愛你")
        assert delta > 5.0

        # Like message
        delta = engine.calculate_affection_delta("喜歡你")
        assert delta > 2.0

    def test_get_quick_replies(self) -> None:
        """Test getting quick reply suggestions."""
        engine = ConversationEngine()
        replies = engine.get_quick_replies("無聊", 5)
        assert len(replies) > 0
        assert all(hasattr(r, "text") for r in replies)

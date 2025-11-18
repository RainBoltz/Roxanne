"""Tests for relationship manager."""

import pytest

from roxanne.core.relationship import RelationshipManager
from roxanne.models.schemas import RelationshipStage, RelationshipState


class TestRelationshipManager:
    """Test relationship management functionality."""

    def test_get_relationship_stage_stranger(self) -> None:
        """Test relationship stage for low affection."""
        stage = RelationshipManager.get_relationship_stage(10)
        assert stage == RelationshipStage.STRANGER

    def test_get_relationship_stage_friend(self) -> None:
        """Test relationship stage for friend level."""
        stage = RelationshipManager.get_relationship_stage(30)
        assert stage == RelationshipStage.FRIEND

    def test_get_relationship_stage_soulmate(self) -> None:
        """Test relationship stage for max affection."""
        stage = RelationshipManager.get_relationship_stage(100)
        assert stage == RelationshipStage.SOULMATE

    def test_update_affection(self) -> None:
        """Test affection update."""
        state = RelationshipState(level=50)
        state = RelationshipManager.update_affection(state, 10)
        assert state.level == 60

    def test_update_affection_max(self) -> None:
        """Test affection doesn't exceed 100."""
        state = RelationshipState(level=95)
        state = RelationshipManager.update_affection(state, 10)
        assert state.level == 100

    def test_update_affection_min(self) -> None:
        """Test affection doesn't go below 0."""
        state = RelationshipState(level=5)
        state = RelationshipManager.update_affection(state, -10)
        assert state.level == 0

    def test_check_achievements_first_message(self) -> None:
        """Test first message achievement."""
        state = RelationshipState(message_count=1, achievements=[])
        new_achievements = RelationshipManager.check_achievements(state, "你好")
        assert "first_msg" in new_achievements

    def test_check_achievements_said_love(self) -> None:
        """Test love declaration achievement."""
        state = RelationshipState(message_count=5, achievements=[])
        new_achievements = RelationshipManager.check_achievements(state, "我愛你")
        assert "said_love" in new_achievements

    def test_check_achievements_affection_milestone(self) -> None:
        """Test affection milestone achievement."""
        state = RelationshipState(level=50, message_count=10, achievements=[])
        new_achievements = RelationshipManager.check_achievements(state, "你好")
        assert "affection_50" in new_achievements

    def test_extract_user_name(self) -> None:
        """Test name extraction from message."""
        name = RelationshipManager.extract_user_name("我叫小明", None)
        assert name == "小明"

        name = RelationshipManager.extract_user_name("我是張三", None)
        assert name == "張三"

    def test_extract_user_name_existing(self) -> None:
        """Test that existing name is not overwritten."""
        name = RelationshipManager.extract_user_name("我叫小明", "小華")
        assert name == "小華"

    def test_get_stage_description(self) -> None:
        """Test getting stage description."""
        desc = RelationshipManager.get_stage_description(RelationshipStage.FRIEND)
        assert len(desc) > 0
        assert isinstance(desc, str)

    def test_get_achievement_message(self) -> None:
        """Test getting achievement message."""
        msg = RelationshipManager.get_achievement_message("first_msg")
        assert len(msg) > 0
        assert "首次對話" in msg

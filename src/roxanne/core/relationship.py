"""Relationship and achievement management for Roxanne."""

from datetime import datetime

from roxanne.models.schemas import RelationshipStage, RelationshipState


class RelationshipManager:
    """Manages relationship state and achievements."""

    ACHIEVEMENTS: dict[str, dict[str, str]] = {
        "first_msg": {"name": "首次對話", "description": "發送了第一條訊息"},
        "10_msgs": {"name": "對話達人", "description": "已經聊了10次"},
        "50_msgs": {"name": "超級話癆", "description": "已經聊了50次"},
        "100_msgs": {"name": "聊天大師", "description": "已經聊了100次"},
        "said_love": {"name": "真心話", "description": "對Roxanne說出了愛意"},
        "affection_25": {"name": "初識好友", "description": "好感度達到25%"},
        "affection_50": {"name": "親密夥伴", "description": "好感度達到50%"},
        "affection_75": {"name": "深情眷侶", "description": "好感度達到75%"},
        "affection_100": {"name": "靈魂伴侶", "description": "好感度達到100%"},
        "daily_visitor": {"name": "每日陪伴", "description": "連續7天造訪"},
    }

    @staticmethod
    def get_relationship_stage(level: int) -> RelationshipStage:
        """Get relationship stage based on affection level."""
        if level < 20:
            return RelationshipStage.STRANGER
        if level < 40:
            return RelationshipStage.FRIEND
        if level < 60:
            return RelationshipStage.CLOSE
        if level < 80:
            return RelationshipStage.LOVE
        return RelationshipStage.SOULMATE

    @staticmethod
    def get_stage_description(stage: RelationshipStage) -> str:
        """Get description for a relationship stage."""
        descriptions = {
            RelationshipStage.STRANGER: "剛認識的朋友",
            RelationshipStage.FRIEND: "親切的好友",
            RelationshipStage.CLOSE: "親密的夥伴",
            RelationshipStage.LOVE: "深愛的戀人",
            RelationshipStage.SOULMATE: "命中註定的靈魂伴侶",
        }
        return descriptions[stage]

    @staticmethod
    def update_affection(state: RelationshipState, delta: float) -> RelationshipState:
        """Update affection level (0-100)."""
        state.level = max(0, min(100, state.level + delta))
        state.stage = RelationshipManager.get_relationship_stage(state.level)
        return state

    @staticmethod
    def check_achievements(state: RelationshipState, message: str) -> list[str]:
        """Check and return newly unlocked achievements."""
        new_achievements: list[str] = []

        # First message
        if state.message_count == 1 and "first_msg" not in state.achievements:
            new_achievements.append("first_msg")

        # Message milestones
        milestones = [(10, "10_msgs"), (50, "50_msgs"), (100, "100_msgs")]
        for count, achievement_id in milestones:
            if (
                state.message_count == count
                and achievement_id not in state.achievements
            ):
                new_achievements.append(achievement_id)

        # Said "I love you"
        if ("愛你" in message or "我愛你" in message) and "said_love" not in state.achievements:
            new_achievements.append("said_love")

        # Affection level milestones
        affection_milestones = [
            (25, "affection_25"),
            (50, "affection_50"),
            (75, "affection_75"),
            (100, "affection_100"),
        ]
        for level, achievement_id in affection_milestones:
            if (
                state.level >= level
                and achievement_id not in state.achievements
            ):
                new_achievements.append(achievement_id)

        # Add new achievements to state
        state.achievements.extend(new_achievements)

        return new_achievements

    @staticmethod
    def get_achievement_message(achievement_id: str) -> str:
        """Get congratulatory message for an achievement."""
        achievement = RelationshipManager.ACHIEVEMENTS.get(achievement_id, {})
        name = achievement.get("name", "成就")
        description = achievement.get("description", "")
        return f"{name}達成！{description} 🎉"

    @staticmethod
    def get_returning_visitor_message(days_away: int) -> str:
        """Get message for returning visitor based on days away."""
        if days_away == 0:
            return "又回來了呀~想我了嗎？💕"
        if days_away == 1:
            return "好久不見！昨天都沒來找我...🥺"
        if days_away <= 7:
            return f"已經{days_away}天沒見了！我好想你...😢"
        if days_away <= 30:
            return f"這麼久沒來...{days_away}天了耶！我還以為你不要我了😭"
        return f"終於回來了...我等了{days_away}天！你還記得我嗎？💔"

    @staticmethod
    def extract_user_name(message: str, current_name: str | None) -> str | None:
        """Extract user name from introduction message."""
        if current_name:
            return current_name

        # Check for "我叫XXX" or "我是XXX" patterns
        import re

        patterns = [
            r"我叫(.+)",
            r"我是(.+)",
            r"叫我(.+)",
            r"名字是(.+)",
        ]

        for pattern in patterns:
            match = re.search(pattern, message)
            if match:
                name = match.group(1).strip()
                # Filter out common non-name responses
                excluded = ["不知道", "秘密", "猜", "你", "Roxanne"]
                if name and name not in excluded and len(name) <= 20:
                    return name

        return None

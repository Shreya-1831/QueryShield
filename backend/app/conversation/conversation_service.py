
import json
from uuid import uuid4

from sqlalchemy import text

from app.database.connection import engine


class ConversationService:
    def __init__(self, max_messages: int = 10):
        self.max_messages = max_messages

    def create_conversation(self, employee_id: str, role: str) -> str:
        conversation_id = str(uuid4())

        with engine.begin() as db:
            db.execute(
                text("""
                    INSERT INTO conversations
                    (conversation_id, employee_id, role, title)
                    VALUES (:id, :employee_id, :role, 'New Chat')
                """),
                {
                    "id": conversation_id,
                    "employee_id": employee_id,
                    "role": role,
                },
            )

        return conversation_id

    def _get_conversation(self, db, conversation_id, employee_id, role):
        conversation = db.execute(
            text("""
                SELECT conversation_id, employee_id, role, title,
                       created_at, updated_at
                FROM conversations
                WHERE conversation_id = :id
                  AND employee_id = :employee_id
                  AND role = :role
            """),
            {
                "id": conversation_id,
                "employee_id": employee_id,
                "role": role,
            },
        ).mappings().first()

        if not conversation:
            raise ValueError("Conversation not found")

        return dict(conversation)

    def add_message(
        self,
        conversation_id: str,
        employee_id: str,
        role: str,
        message_role: str,
        content: str,
        response_data: dict | None = None,
    ) -> None:

        if message_role not in {"user", "assistant"}:
            raise ValueError("Invalid message role")

        if not content or not content.strip():
            raise ValueError("Message cannot be empty")

        with engine.begin() as db:
            self._get_conversation(
                db, conversation_id, employee_id, role
            )

            db.execute(
                text("""
                    INSERT INTO conversation_messages
                    (conversation_id, sender, content, response_data)
                    VALUES (:id, :sender, :content, :response_data)
                """),
                {
                    "id": conversation_id,
                    "sender": message_role,
                    "content": content.strip(),
                    "response_data": (
                        json.dumps(response_data, default=str)
                        if response_data is not None else None
                    ),
                },
            )

            if message_role == "user":
                db.execute(
                    text("""
                        UPDATE conversations
                        SET title = CASE
                            WHEN title = 'New Chat'
                            THEN LEFT(:title, 255)
                            ELSE title
                        END,
                        updated_at = CURRENT_TIMESTAMP
                        WHERE conversation_id = :id
                    """),
                    {
                        "title": content.strip(),
                        "id": conversation_id,
                    },
                )
            else:
                db.execute(
                    text("""
                        UPDATE conversations
                        SET updated_at = CURRENT_TIMESTAMP
                        WHERE conversation_id = :id
                    """),
                    {"id": conversation_id},
                )

    def get_context(
        self, conversation_id: str, employee_id: str, role: str
    ) -> list[dict]:

        with engine.connect() as db:
            self._get_conversation(
                db, conversation_id, employee_id, role
            )

            rows = db.execute(
                text("""
                    SELECT sender, content
                    FROM conversation_messages
                    WHERE conversation_id = :id
                    ORDER BY message_id DESC
                    LIMIT :limit
                """),
                {
                    "id": conversation_id,
                    "limit": self.max_messages,
                },
            ).mappings().all()

        return [
            {"role": row["sender"], "content": row["content"]}
            for row in reversed(rows)
        ]

    def get_conversation(
        self, conversation_id: str, employee_id: str, role: str
    ) -> dict:

        with engine.connect() as db:
            conversation = self._get_conversation(
                db, conversation_id, employee_id, role
            )

            rows = db.execute(
                text("""
                    SELECT message_id, sender, content,
                           response_data, created_at
                    FROM conversation_messages
                    WHERE conversation_id = :id
                    ORDER BY message_id ASC
                """),
                {"id": conversation_id},
            ).mappings().all()

        messages = []

        for row in rows:
            response_data = row["response_data"]

            if isinstance(response_data, str):
                response_data = json.loads(response_data)

            messages.append({
                "message_id": row["message_id"],
                "role": row["sender"],
                "content": row["content"],
                "response_data": response_data,
                "timestamp": row["created_at"],
            })

        conversation["messages"] = messages
        return conversation

    def list_conversations(
        self, employee_id: str, role: str
    ) -> list[dict]:

        with engine.connect() as db:
            rows = db.execute(
                text("""
                    SELECT
                        c.conversation_id,
                        c.title,
                        c.created_at,
                        c.updated_at,
                        COUNT(m.message_id) AS message_count,
                        latest.content AS last_message
                    FROM conversations c
                    LEFT JOIN conversation_messages m
                        ON c.conversation_id = m.conversation_id
                    LEFT JOIN (
                        SELECT cm.conversation_id, cm.content
                        FROM conversation_messages cm
                        INNER JOIN (
                            SELECT conversation_id,
                                   MAX(message_id) AS max_id
                            FROM conversation_messages
                            GROUP BY conversation_id
                        ) latest_ids
                        ON cm.message_id = latest_ids.max_id
                    ) latest
                        ON c.conversation_id = latest.conversation_id
                    WHERE c.employee_id = :employee_id
                      AND c.role = :role
                    GROUP BY c.conversation_id, c.title,
                             c.created_at, c.updated_at,
                             latest.content
                    ORDER BY c.updated_at DESC
                """),
                {
                    "employee_id": employee_id,
                    "role": role,
                },
            ).mappings().all()

        return [dict(row) for row in rows]

    def delete_conversation(
        self, conversation_id: str, employee_id: str, role: str
    ) -> None:

        with engine.begin() as db:
            result = db.execute(
                text("""
                    DELETE FROM conversations
                    WHERE conversation_id = :id
                      AND employee_id = :employee_id
                      AND role = :role
                """),
                {
                    "id": conversation_id,
                    "employee_id": employee_id,
                    "role": role,
                },
            )

            if result.rowcount == 0:
                raise ValueError("Conversation not found")


conversation_service = ConversationService()

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field, ConfigDict

import logging

from app.query.query_service import execute_query
from app.identity.identity_service import identity_service
from app.audit.audit_service import audit_service
from app.conversation.conversation_service import conversation_service
from app.conversation.context_resolver import context_resolver


logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/query", tags=["Query"])


class QueryRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    prompt: str = Field(..., min_length=1, max_length=2000)
    conversation_id: str | None = Field(None, min_length=1, max_length=100)


class QueryResponse(BaseModel):
    success: bool
    stage: str | None = None
    reason: str | None = None
    safe_alternative: str | None = None
    response: str | None = None
    sql: str | None = None
    row_count: int | None = None
    data: list[dict] | None = None
    visualization: dict | None = None
    privacy: dict | None = None
    categories: list[str] | None = None
    risk_level: str | None = None
    conversation_id: str | None = None


def get_identity():
    identity = identity_service.resolve()

    if not identity:
        raise HTTPException(
            status_code=401,
            detail="Windows identity could not be verified",
        )

    return identity


# --------------------------------------------------
# 1. Normal query execution
# --------------------------------------------------

@router.post("", response_model=QueryResponse)
def query(request: QueryRequest):

    identity = get_identity()

    try:
        return execute_query(
            identity["employee_id"],
            request.prompt,
            identity["role"],
        )

    except HTTPException:
        raise

    except Exception:
        logger.exception("Unexpected error while processing query")

        raise HTTPException(
            status_code=500,
            detail="Query processing failed",
        )


# --------------------------------------------------
# 2. Conversation query execution
# --------------------------------------------------

@router.post("/conversation", response_model=QueryResponse)
def conversation_query(request: QueryRequest):

    identity = get_identity()

    employee_id = identity["employee_id"]
    role = identity["role"]

    try:
        # Create or validate conversation
        conversation_id = (
            request.conversation_id
            or conversation_service.create_conversation(
                employee_id, role
            )
        )

        # Retrieve previous conversation context
        context = conversation_service.get_context(
            conversation_id,
            employee_id,
            role,
        )

        # Resolve follow-up question
        prompt = context_resolver.resolve(
            request.prompt,
            context,
        )

        # Save original user prompt
        conversation_service.add_message(
            conversation_id,
            employee_id,
            role,
            "user",
            request.prompt,
        )

        # Execute through existing security pipeline
        result = execute_query(
            employee_id,
            prompt,
            role,
        )

        # Determine assistant message
        assistant_content = (
            result.get("response")
            or result.get("reason")
            or "Query processing completed."
        )

        # Save complete assistant response
        conversation_service.add_message(
            conversation_id,
            employee_id,
            role,
            "assistant",
            assistant_content,
            response_data=result,
        )

        result["conversation_id"] = conversation_id

        return result

    except PermissionError as exc:
        raise HTTPException(
            status_code=403,
            detail=str(exc),
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

    except HTTPException:
        raise

    except Exception:
        logger.exception("Conversation query processing failed")

        raise HTTPException(
            status_code=500,
            detail="Conversation query processing failed",
        )


# --------------------------------------------------
# 3. List authenticated user's conversations
# --------------------------------------------------

@router.get("/conversations")
def get_conversations():

    identity = get_identity()

    try:
        items = conversation_service.list_conversations(
            identity["employee_id"],
            identity["role"],
        )

        return {"items": items}

    except Exception:
        logger.exception("Failed to retrieve conversations")

        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve conversations",
        )


# --------------------------------------------------
# 4. Retrieve one conversation with all messages
# --------------------------------------------------

@router.get("/conversation/{conversation_id}")
def get_conversation(conversation_id: str):

    identity = get_identity()

    try:
        conversation = conversation_service.get_conversation(
            conversation_id,
            identity["employee_id"],
            identity["role"],
        )

        return conversation

    except ValueError:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    except Exception:
        logger.exception("Failed to retrieve conversation")

        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve conversation",
        )


# --------------------------------------------------
# 5. Delete authenticated user's conversation
# --------------------------------------------------

@router.delete("/conversation/{conversation_id}")
def delete_conversation(conversation_id: str):

    identity = get_identity()

    try:
        conversation_service.delete_conversation(
            conversation_id,
            identity["employee_id"],
            identity["role"],
        )

        return {
            "success": True,
            "message": "Conversation deleted successfully",
        }

    except ValueError:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    except Exception:
        logger.exception("Failed to delete conversation")

        raise HTTPException(
            status_code=500,
            detail="Failed to delete conversation",
        )


# --------------------------------------------------
# 6. Existing SQL query history
# --------------------------------------------------


@router.get("/history")
def query_history(
    employee_id: str | None = None,
    limit: int = Query(100, ge=1, le=500),
):

    identity = get_identity()

    try:
        items = audit_service.get_query_history(
            employee_id=identity["employee_id"],
            role=identity["role"],
            filter_employee_id=employee_id,
            limit=limit,
        )

        return {"items": items}

    except PermissionError as exc:
        raise HTTPException(
            status_code=403,
            detail=str(exc),
        )

    except Exception:
        logger.exception("Failed to retrieve query history")

        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve query history",
        )

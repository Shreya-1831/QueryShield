
import re
from typing import Any


class ContextResolver:

    REFERENCE_PATTERNS = (
        r"\bthis\b",
        r"\bthat\b",
        r"\bthese\b",
        r"\bthose\b",
        r"\btheir\b",
        r"\bthem\b",
        r"\bthey\b",
        r"\bit\b",
        r"\bthe same\b",
        r"\bthat list\b",
        r"\bthe list\b",
        r"\bthose results\b",
        r"\bprevious results\b",
    )

    def contains_reference(self, prompt: str) -> bool:
        if not prompt:
            return False

        normalized = prompt.lower().strip()

        return any(
            re.search(pattern, normalized)
            for pattern in self.REFERENCE_PATTERNS
        )

    def resolve(
        self,
        prompt: str,
        context: list[dict[str, Any]]
    ) -> str:

        if not prompt or not prompt.strip():
            raise ValueError("Prompt cannot be empty")

        prompt = prompt.strip()

        if not self.contains_reference(prompt):
            return prompt

        if not context:
            return prompt

        history = []

        for message in context:
            role = message.get("role")
            content = message.get("content")

            if (
                role in {"user", "assistant"}
                and isinstance(content, str)
                and content.strip()
            ):
                history.append(
                    f"{role.upper()}: {content.strip()}"
                )

        if not history:
            return prompt

        conversation_history = "\n\n".join(history)

        return f"""
You are resolving a follow-up question in an ongoing conversation.

CONVERSATION HISTORY:
{conversation_history}

CURRENT QUESTION:
{prompt}

INSTRUCTIONS:
- Resolve references using the complete relevant conversation history.
- Preserve applicable filters and conditions from previous requests.
- Preserve the current population established by previous refinements.
- A refinement adds or changes conditions without silently discarding
  unrelated applicable conditions.
- A follow-up aggregation must use the population established by
  the previous refinements.
- Do not carry forward an obsolete LIMIT when a later request explicitly
  expands or changes the result population.
- Do not assume that every previous condition remains applicable.
- Do not invent tables, columns, relationships, or values.
- Do not infer permissions or modify authorization.
- Return a complete, unambiguous natural-language SQL request.
- Do not generate SQL in this resolver.
"""


context_resolver = ContextResolver()

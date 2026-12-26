
from sqlalchemy import text

from app.policy.policy_service import get_user_policy
from app.database.connection import engine


def _get_column_metadata(tables: dict) -> dict:
    names = sorted(tables)

    if not names:
        return {}

    placeholders = ", ".join(f":t{i}" for i in range(len(names)))
    params = {f"t{i}": table for i, table in enumerate(names)}

    query = text(f"""
        SELECT TABLE_NAME, COLUMN_NAME, COLUMN_TYPE, COLUMN_COMMENT
        FROM information_schema.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE()
          AND TABLE_NAME IN ({placeholders})
        ORDER BY TABLE_NAME, ORDINAL_POSITION
    """)

    with engine.connect() as db:
        rows = db.execute(query, params).mappings().all()

    metadata = {}

    for row in rows:
        table = row["TABLE_NAME"]
        column = row["COLUMN_NAME"]

        if column not in tables[table]:
            continue

        description = row["COLUMN_COMMENT"]

        metadata.setdefault(table, []).append(
            f"  - {table}.{column} ({row['COLUMN_TYPE']})"
            + (f" — {description}" if description else "")
        )

    return metadata


def _get_authorized_relationships(tables: set[str]) -> list[str]:
    if not tables:
        return []

    names = sorted(tables)

    params = {
        f"child_{i}": t for i, t in enumerate(names)
    }
    params.update({
        f"parent_{i}": t for i, t in enumerate(names)
    })

    children = ", ".join(f":child_{i}" for i in range(len(names)))
    parents = ", ".join(f":parent_{i}" for i in range(len(names)))

    query = text(f"""
        SELECT TABLE_NAME, COLUMN_NAME,
               REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
        FROM information_schema.KEY_COLUMN_USAGE
        WHERE TABLE_SCHEMA = DATABASE()
          AND REFERENCED_TABLE_NAME IS NOT NULL
          AND TABLE_NAME IN ({children})
          AND REFERENCED_TABLE_NAME IN ({parents})
        ORDER BY TABLE_NAME, COLUMN_NAME
    """)

    with engine.connect() as db:
        rows = db.execute(query, params).mappings().all()

    return [
        f"{r['TABLE_NAME']}.{r['COLUMN_NAME']} = "
        f"{r['REFERENCED_TABLE_NAME']}.{r['REFERENCED_COLUMN_NAME']}"
        for r in rows
    ]


def build_schema_context(employee_id: str) -> str:
    policy = get_user_policy(employee_id)

    if not policy:
        raise PermissionError("No active data policy found")

    authorized = {
        table: set(data["allowed_columns"])
        for table, data in policy["tables"].items()
        if data["allowed_columns"]
    }

    if not authorized:
        raise PermissionError("No authorized schema available")

    metadata = _get_column_metadata(authorized)
    schemas = []

    for table in sorted(authorized):
        columns = metadata.get(table, [])

        if columns:
            schemas.append(
                f"TABLE: {table}\nAUTHORIZED COLUMNS:\n"
                + "\n".join(columns)
            )

    if not schemas:
        raise PermissionError("No authorized schema available")

    relationships = _get_authorized_relationships(set(authorized))

    context = "\n\n".join(schemas)

    if relationships:
        context += "\n\nAUTHORIZED RELATIONSHIPS:\n"
        context += "\n".join(f"  - {r}" for r in relationships)

    return context

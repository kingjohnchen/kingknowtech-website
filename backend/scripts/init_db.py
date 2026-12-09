import asyncio
from pathlib import Path

import asyncpg
from sqlalchemy.engine import make_url

from app.core.config import settings

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_SQL = ROOT / "database" / "schema.sql"
INIT_SQL = ROOT / "database" / "init-data.sql"


def connection_kwargs() -> dict:
    url = make_url(settings.DATABASE_URL)
    return {
        "user": url.username,
        "password": url.password,
        "host": url.host,
        "port": url.port,
        "database": url.database,
    }


async def main() -> None:
    connection = await asyncpg.connect(**connection_kwargs())
    try:
        admin_table = await connection.fetchval("SELECT to_regclass('public.admin_users')")
        if admin_table is None:
            await connection.execute(SCHEMA_SQL.read_text(encoding="utf-8"))

        admin_exists = await connection.fetchval(
            "SELECT 1 FROM admin_users WHERE username = 'admin' LIMIT 1"
        )
        if admin_exists is None:
            await connection.execute(INIT_SQL.read_text(encoding="utf-8"))
    finally:
        await connection.close()

    print("Database initialization checked.")


if __name__ == "__main__":
    asyncio.run(main())

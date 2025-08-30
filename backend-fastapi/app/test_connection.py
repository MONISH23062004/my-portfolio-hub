import asyncpg
import asyncio

async def test_conn():
    conn = await asyncpg.connect("postgresql://postgres:St%40ts2004@localhost:5432/portfolio_db")
    print("Connected:", conn)
    await conn.close()

asyncio.run(test_conn())

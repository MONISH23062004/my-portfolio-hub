from sqlalchemy import Table, Column, Integer, String, Text, DateTime, func
from .database import metadata

contact = Table(
    "contact",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String(100)),
    Column("email", String(150)),
    Column("message", Text),
    Column("created_at", DateTime, server_default=func.now())
)

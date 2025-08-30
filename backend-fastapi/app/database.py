from sqlalchemy import create_engine, MetaData
from databases import Database
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = "postgresql://postgres:St%40ts2004@localhost:5432/portfolio_db"


database = Database(DATABASE_URL)
metadata = MetaData()
engine = create_engine(DATABASE_URL)

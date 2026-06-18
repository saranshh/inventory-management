import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv, find_dotenv

# Load .env file searching upwards
load_dotenv(find_dotenv())

DATABASE_URL = os.getenv("DATABASE_URL") or os.getenv("DB_URL") or "postgresql://postgres:postgres@db:5473/inventory"


# Connect to postgres
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

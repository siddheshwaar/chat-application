from fastapi import FastAPI
from sqlalchemy import text
from database import engine

app = FastAPI(title="Chatter API")

@app.get("/")
def home():
    return {"message": "Chatter API is running!"}

@app.get("/db-check")
def database_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "MySQL connected successfully!"
        }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }
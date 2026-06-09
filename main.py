from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from typing import List

from database import engine, SessionLocal, get_db
import models
import schemas
import routes

app = FastAPI()

# CORS Middleware
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    models.Base.metadata.create_all(bind=engine)
    # Add any startup seeding here if needed

app.include_router(routes.user_routes)
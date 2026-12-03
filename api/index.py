import os
import sys

BACKEND_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "backend")
)

sys.path.insert(0, BACKEND_DIR)

from fastapi import FastAPI
from starlette.middleware.wsgi import WSGIMiddleware
from app import app as backend_app

app = FastAPI()

app.mount("/api", backend_app)
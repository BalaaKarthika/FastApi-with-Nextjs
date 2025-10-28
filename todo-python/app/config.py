import os
from dotenv import load_dotenv

load_dotenv()

API_BASE_URL = os.getenv("API_BASE_URL", "http://todo.localhost:8000/api/v1")
FRONTEND_HOST = os.getenv("FRONTEND_HOST", "http://next-todo.localhost")
ENVIRONMENT = os.getenv("ENVIRONMENT", "local")
DATABASE_URL = os.getenv("DATABASE_URL")
ASYNC_DATABASE_URL = os.getenv("ASYNC_DATABASE_URL")
REDIS_BROKER_URL = os.getenv("REDIS_BROKER_URL")
SECRET_KEY = os.getenv("SECRET_KEY", "123456")
BACKEND_CORS_ORIGINS = os.getenv("BACKEND_CORS_ORIGINS", "").split(",")



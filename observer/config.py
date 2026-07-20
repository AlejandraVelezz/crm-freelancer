import os
from dotenv import load_dotenv

load_dotenv()


class Config:

    API_URL = os.getenv(
        "API_URL",
        "http://127.0.0.1:8000"
    )

    OBSERVER_NAME = os.getenv(
        "OBSERVER_NAME",
        "Freelancer Observer"
    )

    VERSION = "1.0.0"

    GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
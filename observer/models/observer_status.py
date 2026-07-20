from dataclasses import dataclass
from datetime import datetime


@dataclass
class ObserverStatus:
    connected: bool = False
    running: bool = False
    backend_version: str = ""
    last_sync: datetime | None = None
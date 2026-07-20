from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from database import Base


class Observer(Base):

    __tablename__ = "observers"

    id = Column(Integer, primary_key=True, index=True)

    observer_uuid = Column(String(100), unique=True, nullable=False)

    hostname = Column(String(150), nullable=False)

    sistema_operativo = Column(String(100))

    python_version = Column(String(50))

    observer_version = Column(String(20))

    estado = Column(String(20), default="ONLINE")

    ultimo_heartbeat = Column(DateTime(timezone=True), server_default=func.now())

    creado_en = Column(DateTime(timezone=True), server_default=func.now())
from sqlalchemy import (
    Column,
    Float,
    Integer,
    String,
    Text,
    TIMESTAMP,
    ForeignKey,
    Date,
    DateTime ,
    Boolean
)

from sqlalchemy.orm import(
    Session,
    relationship,
) 

from database import Base


# ==========================================
# USUARIOS
# ==========================================

class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)

    tipo_usuario = Column(String(100), nullable=False)

    nombre = Column(String(100), nullable=False)

    email = Column(String(100), unique=True, nullable=False)

    password = Column(String(255), nullable=False)

    fecha_registro = Column(TIMESTAMP)

    clientes = relationship(
        "Cliente",
        back_populates="usuario"
    )

    proyectos = relationship(
        "Proyecto",
        back_populates="usuario"
    )

    tareas = relationship(
        "Tarea",
        back_populates="usuario"
    )

    correos = relationship(
        "CorreoHistorial",
        back_populates="usuario"
    )
    
    freelancers = relationship(
    "Freelancer",
    back_populates="usuario"
    )


# ==========================================
# CLIENTES
# ==========================================

class Cliente(Base):
    __tablename__ = "clientes"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(150), nullable=False)

    empresa = Column(String(150))

    email = Column(String(150), unique=True)

    telefono = Column(String(50))

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    usuario = relationship(
        "Usuario",
        back_populates="clientes"
    )

    proyectos = relationship(
        "Proyecto",
        back_populates="cliente"
    )

# ==========================================
# FREELANCERS
# ==========================================

class Freelancer(Base):
    __tablename__ = "freelancers"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(150), nullable=False)

    email = Column(String(150), unique=True, nullable=False)

    telefono = Column(String(50))

    especialidad = Column(String(150), nullable=False)

    experiencia = Column(Integer, default=0)

    tarifa_hora = Column(Float, default=0)

    estado = Column(
        String(30),
        default="Disponible"
    )

    descripcion = Column(Text)

    portafolio = Column(String(255))

    github = Column(String(255))

    linkedin = Column(String(255))

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id"),
        nullable=False
    )

    usuario = relationship(
        "Usuario",
        back_populates="freelancers"
    )

    proyectos = relationship(
        "Proyecto",
        back_populates="freelancer"
    )


# ==========================================
# PROYECTOS
# ==========================================

class Proyecto(Base):
    __tablename__ = "proyectos"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(150), nullable=False)

    descripcion = Column(Text)

    estado = Column(String(50))
    
    progreso = Column(Integer, default=0)
    
    fecha_entrega = Column(Date)
    
    fecha_solicitud = Column(DateTime)

    fecha_asignacion = Column(DateTime)

    fecha_inicio = Column(DateTime)

    fecha_finalizacion = Column(DateTime)

    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id")
    )

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    cliente = relationship(
        "Cliente",
        back_populates="proyectos"
    )

    usuario = relationship(
        "Usuario",
        back_populates="proyectos"
    )

    tareas = relationship(
        "Tarea",
        back_populates="proyecto"
    )
    
    freelancer_id = Column(
    Integer,
    ForeignKey("freelancers.id")
) 
    freelancer = relationship(
    "Freelancer",
    back_populates="proyectos"
)
    prioridad = Column(
    String(30),
    default="Media"
)

    presupuesto = Column(
    Float,
    default=0
)

    plan_trabajo = relationship(
        "ProyectoTarea",
        back_populates="proyecto",
        cascade="all, delete-orphan"
)

# =====================================================
# PLAN DE TRABAJO DEL PROYECTO (IA)
# =====================================================

# =====================================================
# PLAN DE TRABAJO DEL PROYECTO (IA)
# =====================================================

class ProyectoTarea(Base):

    __tablename__ = "proyecto_tareas"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id"),
        nullable=False
    )

    # Organización
    fase = Column(
        String(100),
        nullable=False
    )

    orden = Column(
        Integer,
        default=1
    )

    titulo = Column(
        String(200),
        nullable=False
    )

    descripcion = Column(Text)

    # Estado
    estado = Column(
        String(30),
        default="Pendiente"
    )

    porcentaje = Column(
        Integer,
        default=0
    )

    completada = Column(
        Boolean,
        default=False
    )

    # Prioridad
    prioridad = Column(
        String(30),
        default="Media"
    )

    # Tiempo
    horas_estimadas = Column(
        Float,
        default=0
    )

    horas_reales = Column(
        Float,
        default=0
    )

    # Dependencias (se almacenan como JSON en texto)
    dependencias = Column(Text)

    # Criterios de aceptación (JSON)
    criterios_aceptacion = Column(Text)

    # Entregables (JSON)
    entregables = Column(Text)

    # Riesgo
    riesgo = Column(
        String(30),
        default="Bajo"
    )

    # Fechas
    fecha_inicio = Column(DateTime)

    fecha_fin = Column(DateTime)

    fecha_completado = Column(DateTime)

    # IA
    creada_por_ia = Column(
        Boolean,
        default=True
    )

    proyecto = relationship(
        "Proyecto",
        back_populates="plan_trabajo"
    )

    __tablename__ = "proyecto_tareas"

    id = Column(Integer, primary_key=True, index=True)

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id"),
        nullable=False
    )

    # Organización
    fase = Column(String(100), nullable=False)

    orden = Column(Integer, default=1)

    titulo = Column(String(200), nullable=False)

    descripcion = Column(Text)

    # Estado
    estado = Column(
        String(30),
        default="Pendiente"
    )

    porcentaje = Column(
        Integer,
        default=0
    )

    completada = Column(
        Boolean,
        default=False
    )

    # Prioridad
    prioridad = Column(
        String(30),
        default="Media"
    )

    # Tiempo
    horas_estimadas = Column(
        Float,
        default=0
    )

    horas_reales = Column(
        Float,
        default=0
    )

    # Dependencias
    dependencias = Column(Text)

    # Criterios
    criterios_aceptacion = Column(Text)

    # Entregables
    entregables = Column(Text)

    # Riesgo
    riesgo = Column(
        String(30),
        default="Bajo"
    )

    # Fechas
    fecha_inicio = Column(DateTime)

    fecha_fin = Column(DateTime)

    fecha_completado = Column(DateTime)

    # IA
    creada_por_ia = Column(
        Boolean,
        default=True
    )

    proyecto = relationship(
        "Proyecto",
        back_populates="plan_trabajo"
    )

    __tablename__ = "proyecto_tareas"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id"),
        nullable=False
    )

    titulo = Column(
        String(200),
        nullable=False
    )

    descripcion = Column(Text)

    orden = Column(
        Integer,
        default=1
    )

    estado = Column(
        String(30),
        default="Pendiente"
    )

    horas_estimadas = Column(
        Float,
        default=0
    )

    completada = Column(
        Boolean,
        default=False
    )

    porcentaje = Column(
        Integer,
        default=0
    )

    creada_por_ia = Column(
        Boolean,
        default=True
    )

    fecha_inicio = Column(DateTime)

    fecha_fin = Column(DateTime)

    proyecto = relationship(
        "Proyecto",
        back_populates="plan_trabajo"
    )

# ==========================================
# TAREAS
# ==========================================

class Tarea(Base):
    __tablename__ = "tareas"

    id = Column(Integer, primary_key=True, index=True)

    titulo = Column(String(150), nullable=False)

    descripcion = Column(Text)

    estado = Column(String(50))

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id")
    )

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    proyecto = relationship(
        "Proyecto",
        back_populates="tareas"
    )

    usuario = relationship(
        "Usuario",
        back_populates="tareas"
    )


# ==========================================
# CORREOS
# ==========================================

class CorreoHistorial(Base):
    __tablename__ = "correos_historial"

    id = Column(Integer, primary_key=True, index=True)

    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id")
    )

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id")
    )

    asunto = Column(String(200))

    contenido = Column(Text, nullable=False)

    fecha = Column(TIMESTAMP)

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    usuario = relationship(
        "Usuario",
        back_populates="correos"
    )

    cliente = relationship(
        "Cliente"
    )

    proyecto = relationship(
        "Proyecto"
    )

# ==========================================
# NOTIFICACIONES
# ==========================================

class Notificacion(Base):
    __tablename__ = "notificaciones"

    id = Column(Integer, primary_key=True, index=True)

    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id")
    )

    mensaje = Column(Text)

    leida = Column(Integer)

    fecha = Column(TIMESTAMP)

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    usuario = relationship(
    "Usuario"
    )

    cliente = relationship(
    "Cliente"
    )


# ==========================================
# ARCHIVOS
# ==========================================

class Archivo(Base):
    __tablename__ = "archivos"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(255), nullable=False)

    ruta = Column(String(500), nullable=False)

    tipo = Column(String(100))

    fecha = Column(TIMESTAMP)

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id")
    )

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    proyecto = relationship("Proyecto")

    usuario = relationship("Usuario")



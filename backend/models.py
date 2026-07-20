from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Text,
    Boolean,
    Date,
    DateTime,
    TIMESTAMP,
    ForeignKey
)

from sqlalchemy.sql import func

from sqlalchemy.orm import relationship

from database import Base


# ==========================================================
# USUARIOS
# ==========================================================

class Usuario(Base):

    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)

    tipo_usuario = Column(String(50),index=True,nullable=False)

    nombre = Column(String(100), nullable=False)

    email = Column(String(150), unique=True,index=True, nullable=False)

    password = Column(String(255), nullable=False)

    fecha_registro = Column(
    TIMESTAMP,
    server_default=func.now(),
    nullable=False
)

    clientes = relationship(
        "Cliente",
        back_populates="usuario"
    )

    freelancers = relationship(
        "Freelancer",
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
    
    archivos = relationship(
    "Archivo",
    back_populates="usuario"
    )
    
    notificaciones = relationship(
    "Notificacion",
    back_populates="usuario"
    )


# ==========================================================
# CLIENTES
# ==========================================================

class Cliente(Base):

    __tablename__ = "clientes"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(150), nullable=False)

    empresa = Column(String(150))

    email = Column(String(150), unique=True,index=True)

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
    
    correos = relationship(
    "CorreoHistorial",
    back_populates="cliente",
    cascade="all, delete-orphan"
    )
    
    notificaciones = relationship(
    "Notificacion",
    back_populates="cliente",
    cascade="all, delete-orphan"
    )


# ==========================================================
# FREELANCERS
# ==========================================================

class Freelancer(Base):

    __tablename__ = "freelancers"

    id = Column(Integer, primary_key=True, index=True)

    nombre = Column(String(150), nullable=False)

    email = Column(String(150), unique=True,index=True, nullable=False)

    telefono = Column(String(50))

    especialidad = Column(String(150), nullable=False)

    experiencia = Column(Integer, default=0)

    tarifa_hora = Column(Float, default=0)

    estado = Column(String(30), index=True,default="Disponible")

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
    
# ==========================================================
# PROYECTOS
# ==========================================================

class Proyecto(Base):

    __tablename__ = "proyectos"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # Información general
    nombre = Column(
        String(150),
        nullable=False
    )

    descripcion = Column(Text)

    estado = Column(
        String(50),
        index=True,
        default="Solicitado"
    )

    progreso = Column(
        Integer,
        default=0
    )

    prioridad = Column(
        String(30),
        default="Media"
    )

    presupuesto = Column(
        Float,
        default=0
    )

    # Fechas
    fecha_solicitud = Column(DateTime)

    fecha_asignacion = Column(DateTime)

    fecha_inicio = Column(DateTime)

    fecha_entrega = Column(Date)

    fecha_finalizacion = Column(DateTime)

    # Relaciones
    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id"),
        nullable=False
    )

    freelancer_id = Column(
        Integer,
        ForeignKey("freelancers.id")
    )

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id"),
        nullable=False
    )
    
    tipo = Column(
    String(100),
    default="Aplicación Web"
   )

    nivel = Column(
    String(30),
    default="Intermedio"
    )

    tecnologias = Column(Text)
    
    # ==========================================================
# CONFIGURACIÓN DEL REPOSITORIO
# ==========================================================

    repositorio_git = Column(String(255),nullable=True)

    proveedor_git = Column(
        String(50),
        default="GitHub"
    )

    rama_principal = Column(
        String(100),
        nullable=True,
        default="main"
    )

    ultimo_commit = Column(String(100),nullable=True)
    

    observer_activo = Column(
        Boolean,
        default=False
    )

    ultima_sincronizacion = Column(DateTime)

    # ==========================================================
# CONFIGURACIÓN IA
# ==========================================================

    metodologia = Column(
        String(100),
        nullable=True,
        default="Scrum"
    )

    horas_diarias = Column(
        Integer,
        default=8
    )

    cantidad_desarrolladores = Column(
        Integer,
        default=1
    )

    nivel_planificacion = Column(
        String(50),
        default="Balanceado"
    )

# ==========================================================
# MÉTRICAS
# ==========================================================

    avance_real = Column(
        Float,
        default=0
    )
    
    calidad_codigo = Column(
        Float,
        default=0
    )
    
    riesgo_proyecto = Column(
        Float,
        default=0
    )
        
    
    
    cliente = relationship(
        "Cliente",
        back_populates="proyectos"
    )

    freelancer = relationship(
        "Freelancer",
        back_populates="proyectos"
    )

    usuario = relationship(
        "Usuario"
    )

    tareas = relationship(
        "Tarea",
        back_populates="proyecto",
        cascade="all, delete-orphan"
    )

    plan_trabajo = relationship(
        "ProyectoTarea",
        back_populates="proyecto",
        cascade="all, delete-orphan"
    )

    correos = relationship(
        "CorreoHistorial",
        back_populates="proyecto",
        cascade="all, delete-orphan"
    )

    archivos = relationship(
        "Archivo",
        back_populates="proyecto",
        cascade="all, delete-orphan"
    )
    
    fases = relationship(
    "Fase",
    back_populates="proyecto",
    cascade="all, delete-orphan"
    )
    
    

   
    
    
# ==========================================================
# PLAN DE TRABAJO (IA)
# ==========================================================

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
        String(30),index=True,
        default="Pendiente"
    )

    completada = Column(
        Boolean,
        default=False
    )

    porcentaje = Column(
        Integer,
        default=0
    )

    # Prioridad
    prioridad = Column(
        String(30),
        index=True,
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

    # Información generada por IA
    dependencias = Column(Text)

    criterios_aceptacion = Column(Text)

    entregables = Column(Text)

    riesgo = Column(
        String(30),
        default="Bajo"
    )

    # Fechas
    fecha_inicio = Column(DateTime)

    fecha_fin = Column(DateTime)

    fecha_completado = Column(DateTime)

    # Control IA
    creada_por_ia = Column(
        Boolean,
        default=True
    )
    
    # ==========================================================
# ANÁLISIS IA
# ==========================================================

    confianza_ia = Column(
        Float,
        default=0
    )

    ultima_revision_ia = Column(DateTime)

    motivo_recomendacion = Column(Text)

    evidencia_resumen = Column(Text)

    proyecto = relationship(
        "Proyecto",
        back_populates="plan_trabajo"
    )
    
# ==========================================================
# TAREAS GENERALES
# ==========================================================

class Tarea(Base):

    __tablename__ = "tareas"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    titulo = Column(
        String(150),
        nullable=False
    )

    descripcion = Column(Text)
    
    prioridad = Column(
    String(20),
    default="Media"
    )

    porcentaje = Column(
    Float,
    default=0
    )

    fecha_inicio = Column(Date)

    fecha_fin = Column(Date)

    estado = Column(
        String(50),
        default="Pendiente"
    )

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
    
    fase_id = Column(Integer, ForeignKey("fases.id"))

    fase = relationship(
         "Fase",
          back_populates="tareas"
)


# ==========================================================
# HISTORIAL DE CORREOS
# ==========================================================

class CorreoHistorial(Base):

    __tablename__ = "correos_historial"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id")
    )

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id")
    )

    asunto = Column(
        String(200)
    )

    contenido = Column(
        Text,
        nullable=False
    )

    fecha = Column(
    TIMESTAMP,
    server_default=func.now(),
    nullable=False
)

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    usuario = relationship(
        "Usuario",
        back_populates="correos"
    )

    cliente = relationship(
    "Cliente",
    back_populates="correos"
    )

    proyecto = relationship(
    "Proyecto",
    back_populates="correos"
    )


# ==========================================================
# NOTIFICACIONES
# ==========================================================

class Notificacion(Base):

    __tablename__ = "notificaciones"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    cliente_id = Column(
        Integer,
        ForeignKey("clientes.id")
    )

    mensaje = Column(Text)

    leida = Column(
        Boolean,
        default=False
    )

    fecha = Column(
    TIMESTAMP,
    server_default=func.now(),
    nullable=False
)

    usuario_id = Column(
        Integer,
        ForeignKey("usuarios.id")
    )

    usuario = relationship(
    "Usuario",
    back_populates="notificaciones"
    )

    cliente = relationship(
    "Cliente",
    back_populates="notificaciones"
    )


# ==========================================================
# ARCHIVOS
# ==========================================================

class Archivo(Base):

    __tablename__ = "archivos"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    nombre = Column(
        String(255),
        nullable=False
    )

    ruta = Column(
        String(500),
        nullable=False
    )

    tipo = Column(
        String(100)
    )

    fecha = Column(
    TIMESTAMP,
    server_default=func.now(),
    nullable=False
)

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
    back_populates="archivos"
    )

    usuario = relationship(
    "Usuario",
    back_populates="archivos"
    ) 
    
    # Relaciones

cliente_id = Column(
    Integer,
    ForeignKey("clientes.id"),
    nullable=False
)

freelancer_id = Column(
    Integer,
    ForeignKey("freelancers.id")
)

usuario_id = Column(
    Integer,
    ForeignKey("usuarios.id"),
    nullable=False
)

cliente = relationship(
    "Cliente",
    back_populates="proyectos"
)

freelancer = relationship(
    "Freelancer",
    back_populates="proyectos"
)

usuario = relationship(
    "Usuario"
)

tareas = relationship(
    "Tarea",
    back_populates="proyecto",
    cascade="all, delete-orphan"
)

plan_trabajo = relationship(
    "ProyectoTarea",
    back_populates="proyecto",
    cascade="all, delete-orphan"
)

correos = relationship(
    "CorreoHistorial",
    back_populates="proyecto",
    cascade="all, delete-orphan"
)

archivos = relationship(
    "Archivo",
    back_populates="proyecto",
    cascade="all, delete-orphan"
)




class Fase(Base):
    __tablename__ = "fases"

    id = Column(Integer, primary_key=True, index=True)
    proyecto_id = Column(Integer, ForeignKey("proyectos.id"))
    nombre = Column(String(150), nullable=False)
    descripcion = Column(Text)
    orden = Column(Integer, default=1)
    porcentaje = Column(Float, default=0)
    estado = Column(String(30), default="Pendiente")

    proyecto = relationship("Proyecto", back_populates="fases")
    tareas = relationship("Tarea", back_populates="fase")
    
    
class EvidenciaObserver(Base):

    __tablename__ = "evidencias_observer"

    id = Column(Integer, primary_key=True, index=True)

    proyecto_id = Column(
        Integer,
        ForeignKey("proyectos.id"),
        nullable=False
    )

    proyecto_tarea_id = Column(
        Integer,
        ForeignKey("proyecto_tareas.id")
    )

    fecha = Column(
        DateTime,
        server_default=func.now()
    )

    commit_hash = Column(String(120))

    branch = Column(String(100))

    autor = Column(String(150))

    archivos_creados = Column(Integer, default=0)

    archivos_modificados = Column(Integer, default=0)

    archivos_eliminados = Column(Integer, default=0)

    lineas_agregadas = Column(Integer, default=0)

    lineas_eliminadas = Column(Integer, default=0)

    pruebas_ok = Column(Integer, default=0)

    pruebas_error = Column(Integer, default=0)

    score_calidad = Column(Float, default=0)

    confianza_ia = Column(Float, default=0)

    resumen = Column(Text)

    proyecto = relationship("Proyecto")

    proyecto_tarea = relationship("ProyectoTarea")
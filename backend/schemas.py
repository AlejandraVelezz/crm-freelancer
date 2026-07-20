from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date,datetime
from typing import Optional
from datetime import date

# ==================================================
# LOGIN
# ==================================================

class UsuarioLogin(BaseModel):
    email: EmailStr
    password: str


# ==================================================
# REGISTRO
# ==================================================

class UsuarioRegistro(BaseModel):
    nombre: str
    email: EmailStr
    password: str
    tipo_usuario: str = "Cliente"


# ==================================================
# RESPUESTA USUARIO
# ==================================================

class UsuarioRespuesta(BaseModel):
    id: int
    nombre: str
    email: EmailStr
    tipo_usuario: str

    class Config:
        from_attributes = True


# ==================================================
# TOKEN
# ==================================================

from typing import Dict, Any

class Token(BaseModel):
    access_token: str
    token_type: str
    usuario: Dict[str, Any]


# ==================================================
# CLIENTES
# ==================================================

class ClienteBase(BaseModel):
    nombre: str
    empresa: Optional[str] = None
    email: EmailStr
    telefono: Optional[str] = None


class ClienteCreate(ClienteBase):
    password: str


class ClienteResponse(ClienteBase):
    id: int
    usuario_id: int

    class Config:
        from_attributes = True




# ==================================================
# PROYECTOS
# ==================================================

from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date


class ProyectoBase(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    estado: str = "Pendiente"
    prioridad: str = "Media"
    presupuesto: float = 0
    progreso: int = 0
    fecha_entrega: Optional[date] = None
    cliente_id: int
    freelancer_id: Optional[int] = None
    
    # ===============================
# GIT
# ===============================

    repositorio_git: Optional[str] = None
    proveedor_git: Optional[str] = None
    rama_principal: Optional[str] = None
    
    metodologia: Optional[str] = None
    horas_diarias: Optional[int] = None
    cantidad_desarrolladores: Optional[int] = None
    nivel_planificacion: Optional[str] = None

class ProyectoCreate(ProyectoBase):
    pass


class ProyectoUpdate(ProyectoBase):
    pass


# ==========================================
# RESÚMENES
# ==========================================

class ClienteResumen(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True


class FreelancerResumen(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True


# ==========================================
# RESPUESTA PROYECTO
# ==========================================

class ProyectoResponse(ProyectoBase):
    id: int

    fecha_solicitud: Optional[datetime] = None
    fecha_asignacion: Optional[datetime] = None
    fecha_inicio: Optional[datetime] = None
    fecha_finalizacion: Optional[datetime] = None
    observer_activo: bool = False

    ultimo_commit: Optional[str] = None

    proveedor_git: Optional[str] = None

    rama_principal: Optional[str] = None

    ultima_sincronizacion: Optional[datetime] = None

    avance_real: float = 0

    calidad_codigo: float = 0

    riesgo_proyecto: float = 0

    cliente: ClienteResumen
    freelancer: Optional[FreelancerResumen] = None

    class Config:
        from_attributes = True


class ProyectoCliente(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True


class ProyectoUsuario(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True

# ==================================================
# TAREAS
# ==================================================

class TareaBase(BaseModel):
    titulo: str
    descripcion: Optional[str] = None
    estado: str = "Pendiente"


class TareaCreate(TareaBase):
    proyecto_id: int
    usuario_id: int


class TareaResponse(TareaBase):
    id: int
    proyecto_id: int
    usuario_id: int

    class Config:
        from_attributes = True


# ==================================================
# HISTORIAL DE CORREOS
# ==================================================

class CorreoCreate(BaseModel):
    cliente_id: int
    proyecto_id: int
    contenido: str
    usuario_id: int


class CorreoResponse(CorreoCreate):
    id: int

    class Config:
        from_attributes = True


# ==========================================
# FREELANCERS
# ==========================================

from typing import Optional
from pydantic import BaseModel, EmailStr


class FreelancerBase(BaseModel):

    nombre: str

    email: EmailStr

    telefono: Optional[str] = None

    especialidad: str

    experiencia: int = 0

    tarifa_hora: float = 0

    estado: str = "Disponible"

    descripcion: Optional[str] = None

    portafolio: Optional[str] = None

    github: Optional[str] = None

    linkedin: Optional[str] = None


class FreelancerCreate(FreelancerBase):

    password: str


class FreelancerUpdate(FreelancerBase):

    password: Optional[str] = None


class FreelancerResponse(FreelancerBase):

    id: int

    usuario_id: int

    class Config:

        from_attributes = True
        
    
# ===========================================================
# PLAN DE TRABAJO IA
# ===========================================================

# ===========================================================
# PLAN DE TRABAJO IA
# ===========================================================

class ProyectoTareaBase(BaseModel):

    fase: str

    orden: int

    titulo: str

    descripcion: str | None = None

    prioridad: str = "Media"

    horas_estimadas: float = 0

    horas_reales: float = 0

    dependencias: list[str] = []

    criterios_aceptacion: list[str] = []

    entregables: list[str] = []

    riesgo: str = "Bajo"


class ProyectoTareaCreate(ProyectoTareaBase):

    proyecto_id: int


class ProyectoTareaUpdate(BaseModel):

    estado: str

    completada: bool

    porcentaje: int


class ProyectoTareaResponse(ProyectoTareaBase):

    id: int

    proyecto_id: int

    estado: str

    completada: bool

    porcentaje: int

    creada_por_ia: bool

    class Config:

        from_attributes = True


class EvidenciaObserverBase(BaseModel):

    proyecto_id: int

    proyecto_tarea_id: Optional[int] = None

    commit_hash: Optional[str] = None

    branch: Optional[str] = None

    autor: Optional[str] = None

    archivos_creados: int = 0

    archivos_modificados: int = 0

    archivos_eliminados: int = 0

    lineas_agregadas: int = 0

    lineas_eliminadas: int = 0

    pruebas_ok: int = 0

    pruebas_error: int = 0

    score_calidad: float = 0

    confianza_ia: float = 0

    resumen: Optional[str] = None


class EvidenciaObserverCreate(EvidenciaObserverBase):
    pass


class EvidenciaObserverResponse(EvidenciaObserverBase):

    id: int

    fecha: datetime

    class Config:
        from_attributes = True
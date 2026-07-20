from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from routers.proyecto_tareas import router as proyecto_tareas_router
from database import get_db, engine, Base
from models import Usuario
from routers.usuarios import router as usuarios_router
# Importación de Routers
from routers.auth import router as auth_router
from routers.clientes import router as clientes_router  
from routers.proyectos import router as proyectos_router
from routers import ia
from routers.correo import router as correo_router
from routers.tareas import router as tareas_router
from routers.ia import router as ia_router
from routers.archivos import router as archivos_router
from routers.dashboard import router as dashboard_router
from routers.dashboard_admin import router as dashboard_admin_router
from routers.freelancers import router as freelancers_router
from routers.workflow import router as workflow_router
from routers.planificador import router as planificador_router
from routers.observer import router as observer_router
from routers.observer import router as observer_router

# Crear las tablas en MySQL/MariaDB si no existen
Base.metadata.create_all(bind=engine)

# ÚNICA DECLARACIÓN DE LA APP
app = FastAPI(
    title="CRM Freelancer",
    version="1.0"
)

# ==========================================
# CONFIGURACIÓN CORS (UNA SOLA VEZ)
# ==========================================
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Permite GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],  # Permite todas las cabeceras (incluyendo Authorization)
)

# ==========================================
# RUTAS DIRECTAS
# ==========================================
@app.get("/")
def inicio():
    return {
        "mensaje": "CRM Freelancer funcionando correctamente"
    }


@app.get("/usuarios")
def listar_usuarios(db: Session = Depends(get_db)):
    return db.query(Usuario).all()



# ==========================================
# INCLUSIÓN DE ROUTERS
# ==========================================
app.include_router(auth_router)
app.include_router(clientes_router)
app.include_router(proyectos_router)
app.include_router(ia.router)
app.include_router(correo_router)
app.include_router(usuarios_router)
app.include_router(tareas_router)

app.include_router(ia_router)
app.include_router(archivos_router)
app.include_router(dashboard_router)
app.include_router(dashboard_admin_router)
app.include_router(freelancers_router)
app.include_router(proyecto_tareas_router)
app.include_router(workflow_router)
app.include_router(planificador_router)
app.include_router(observer_router)
app.include_router(observer_router)
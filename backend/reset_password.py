from database import SessionLocal
from backend.models_old import Usuario
from security import hash_password

EMAIL = "juan@freelancer.crm.com"
NUEVA_PASSWORD = "Admin123*"

db = SessionLocal()

try:

    usuario = db.query(Usuario).filter(
        Usuario.email == EMAIL
    ).first()

    if usuario is None:
        print("❌ Usuario no encontrado")

    else:

        usuario.password = hash_password(NUEVA_PASSWORD)

        db.commit()

        print("✅ Contraseña actualizada correctamente")
        print(f"Usuario: {EMAIL}")
        print(f"Nueva contraseña: {NUEVA_PASSWORD}")

finally:

    db.close()
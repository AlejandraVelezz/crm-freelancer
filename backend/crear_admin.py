from database import SessionLocal
from backend.models_old import Usuario
from security import hash_password

db = SessionLocal()

existe = db.query(Usuario).filter(
    Usuario.email == "admin@crm.com"
).first()

if existe:

    print("El administrador ya existe.")

else:

    admin = Usuario(

        nombre="Administrador",

        email="admin@crm.com",

        password=hash_password("123456"),

        tipo_usuario="Administrador"

    )

    db.add(admin)

    db.commit()

    print("Administrador creado correctamente.")
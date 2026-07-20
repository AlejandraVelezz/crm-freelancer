from services.observer_service import ObserverService
from services.backend_client import BackendClient


def main():

    observer = ObserverService()
    observer.start()

    proyecto_id = 2

    repositorio = "https://github.com/AlejandraVelezz/CRM-freelancers"

    datos = observer.obtener_estadisticas_commit(
        repositorio
    )

    datos["proyecto_id"] = proyecto_id

    client = BackendClient()

    print("\nEnviando evidencia...\n")

    ok, respuesta = client.registrar_evidencia(datos)

    print(ok)
    print(respuesta)

    if ok:

        print("\nEvaluando proyecto con IA...\n")

        ok, resultado = client.evaluar_proyecto(
            proyecto_id
        )

        print(ok)
        print(resultado)


if __name__ == "__main__":
    main()
from github import Github

from config import settings
from models import EvidenciaObserver


class ObserverService:

    def __init__(self):
        self.github = Github(settings.GITHUB_TOKEN)

    def obtener_repositorio(self, url_repo):

        nombre = (
            url_repo
            .replace("https://github.com/", "")
            .replace(".git", "")
        )

        return self.github.get_repo(nombre)

    def ultimo_commit(self, url_repo):

        repo = self.obtener_repositorio(url_repo)

        commit = repo.get_commits()[0]

        return {
            "hash": commit.sha,
            "mensaje": commit.commit.message,
            "autor": commit.commit.author.name,
            "fecha": commit.commit.author.date,
        }

    def obtener_estadisticas_commit(self, url_repo):

        repo = self.obtener_repositorio(url_repo)

        commit = repo.get_commits()[0]

        stats = commit.stats

        # Convertimos a lista para evitar problemas con algunas versiones de PyGithub
        files = list(commit.files)

        return {
            "hash": commit.sha,
            "mensaje": commit.commit.message,
            "autor": commit.commit.author.name,
            "fecha": commit.commit.author.date,
            "archivos": len(files),
            "lineas_agregadas": stats.additions,
            "lineas_eliminadas": stats.deletions,
            "total": stats.total,
        }

    def guardar_evidencia(
        self,
        db,
        proyecto,
        datos
    ):

        # Evitar guardar el mismo commit dos veces
        evidencia_existente = (
            db.query(EvidenciaObserver)
            .filter(
                EvidenciaObserver.commit_hash == datos["hash"],
                EvidenciaObserver.proyecto_id == proyecto.id
            )
            .first()
        )

        if evidencia_existente:
            return evidencia_existente

        evidencia = EvidenciaObserver(

            proyecto_id=proyecto.id,

            commit_hash=datos["hash"],

            autor=datos["autor"],

            archivos_modificados=datos["archivos"],

            lineas_agregadas=datos["lineas_agregadas"],

            lineas_eliminadas=datos["lineas_eliminadas"],

            resumen=datos["mensaje"]

        )

        db.add(evidencia)
        db.commit()
        db.refresh(evidencia)

        return evidencia

    def sincronizar(
        self,
        db,
        proyecto
    ):
        """
        Obtiene el último commit del repositorio,
        guarda la evidencia y la devuelve.
        """

        datos = self.obtener_estadisticas_commit(
            proyecto.repositorio_git
        )

        evidencia = self.guardar_evidencia(
            db,
            proyecto,
            datos
        )

        return evidencia
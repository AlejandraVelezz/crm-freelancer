import time

from github import Github

from config import Config
from models.observer_status import ObserverStatus
from services.backend_client import BackendClient


class ObserverService:

    def __init__(self):

        self.status = ObserverStatus()
        self.backend = BackendClient()

        self.github = Github(
            Config.GITHUB_TOKEN
        )

    def start(self):

        self.status.running = True

        print("=" * 50)
        print(Config.OBSERVER_NAME)
        print(f"Versión: {Config.VERSION}")
        print("=" * 50)

        print("\nObserver iniciado correctamente\n")

        ok, data = self.backend.health()

        if ok:
            print("🟢 CRM conectado")
            print(data)
        else:
            print("🔴 CRM no disponible")
            print(data)

    # ===========================================
    # Obtener repositorio
    # ===========================================
    def obtener_repositorio(self, url_repo):

        nombre = (
            url_repo
            .replace("https://github.com/", "")
            .replace(".git", "")
        )

        return self.github.get_repo(nombre)

    # ===========================================
    # Obtener información del último commit
    # ===========================================
    def obtener_estadisticas_commit(self, url_repo):

        repo = self.obtener_repositorio(url_repo)

        commit = repo.get_commits()[0]

        stats = commit.stats
        
        files = list(commit.files)

        return {

            "commit_hash": commit.sha,

            "branch": repo.default_branch,

            "autor": commit.commit.author.name,

            "archivos_creados": 0,

            "archivos_modificados": len(list(commit.files)),

            "archivos_eliminados": 0,

            "lineas_agregadas": stats.additions,

            "lineas_eliminadas": stats.deletions,

            "pruebas_ok": 0,

            "pruebas_error": 0,

            "score_calidad": 80,

            "confianza_ia": 90,

            "resumen": commit.commit.message

        }
import requests
from config import Config


class BackendClient:

    def __init__(self):
        self.base_url = Config.API_URL

    def health(self):
        try:
            response = requests.get(
                f"{self.base_url}/observer/health",
                timeout=5
            )

            if response.status_code == 200:
                return True, response.json()

            return False, {
                "error": f"Código HTTP {response.status_code}"
            }

        except Exception as e:
            return False, {
                "error": str(e)
            }

    def registrar_evidencia(self, datos: dict):
        try:
            response = requests.post(
                f"{self.base_url}/observer/evidencias",
                json=datos,
                timeout=10
            )

            response.raise_for_status()

            return True, response.json()

        except Exception as e:
            return False, {
                "error": str(e)
            }

    def evaluar_proyecto(self, proyecto_id: int):
        try:
            response = requests.post(
                f"{self.base_url}/observer/evaluar/{proyecto_id}",
                timeout=60
            )

            response.raise_for_status()

            return True, response.json()

        except Exception as e:
            return False, {
                "error": str(e)
            }
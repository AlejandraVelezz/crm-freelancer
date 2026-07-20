from .client import IAClient
from .prompts import prompt_generar_correo


class EmailGenerator:

    def __init__(self):

        self.ia = IAClient()

    def generar(

        self,

        cliente,

        proyecto,

        usuario,

        datos

    ):

        prompt = prompt_generar_correo(

            cliente,

            proyecto,

            usuario,

            datos

        )

        system = """

Eres un experto en comunicación empresarial.

"""

        return self.ia.consultar(

            system,

            prompt

        )
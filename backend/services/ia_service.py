from groq import Groq

from config import settings


class IAService:

    def __init__(self):

        self.client = Groq(
            api_key=settings.GROQ_API_KEY
        )

    def generar_respuesta(self, prompt: str):

        respuesta = self.client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "system",
                    "content": (
                        "Eres un Project Manager Senior especializado "
                        "en proyectos de software."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.3

        )

        return respuesta.choices[0].message.content


ia_service = IAService()
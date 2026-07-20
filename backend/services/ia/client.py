from groq_client import client


class IAClient:

    def consultar(
        self,
        system: str,
        prompt: str
    ):

        respuesta = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[

                {
                    "role": "system",
                    "content": system
                },

                {
                    "role": "user",
                    "content": prompt
                }

            ]

        )

        return respuesta.choices[0].message.content
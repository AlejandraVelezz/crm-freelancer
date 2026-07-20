import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from config import settings


def enviar_correo(destinatario, asunto, contenido):

    mensaje = MIMEMultipart()

    mensaje["From"] = settings.EMAIL_USER
    mensaje["To"] = destinatario
    mensaje["Subject"] = asunto

    mensaje.attach(
        MIMEText(contenido, "plain", "utf-8")
    )

    servidor = smtplib.SMTP("smtp.gmail.com", 587)

    servidor.starttls()

    servidor.login(
        settings.EMAIL_USER,
        settings.EMAIL_PASSWORD
    )

    servidor.send_message(mensaje)

    servidor.quit()
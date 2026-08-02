<!-- ========================================================= -->
<!--                        HERO                               -->
<!-- ========================================================= -->

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&height=220&color=0:2563EB,100:7C3AED&text=CRM%20Freelancer&fontSize=50&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Full%20Stack%20CRM%20with%20Artificial%20Intelligence&descAlignY=58"/>
</p>

<p align="center">

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-AI-purple?style=for-the-badge)

</p>

---

# 📖 Descripción

**CRM Freelancer** es una plataforma web **Full Stack** diseñada para optimizar la administración de clientes, proyectos y tareas en un entorno centralizado.

La aplicación incorpora **Inteligencia Artificial** mediante **Groq** para automatizar la generación de correos profesionales, permitiendo mejorar la productividad y optimizar la comunicación con los clientes.

El proyecto fue desarrollado bajo una arquitectura **Cliente-Servidor**, implementando una **API REST** con **FastAPI**, un frontend moderno en **React** y una base de datos relacional en **MySQL**, utilizando autenticación segura mediante **JWT**.

---

# ✨ Características

- 👤 Autenticación segura mediante JWT
- 👥 Gestión de clientes
- 📁 Gestión de proyectos
- ✅ Gestión de tareas
- 🤖 Generación inteligente de correos con IA
- 📧 Historial de correos generados
- ⚡ API REST desarrollada con FastAPI
- 🗄️ Base de datos relacional MySQL
- 🎨 Interfaz desarrollada en React
- 🔒 Arquitectura Cliente-Servidor

---

# 🖼 Vista previa

> Próximamente se agregarán capturas del sistema.

```
docs/screenshots/
```

---

# 🏗 Arquitectura

```text
                   Usuario
                      │
                      ▼
             React Frontend
                      │
                 Axios HTTP
                      │
                      ▼
             FastAPI REST API
                      │
          JWT Authentication
                      │
              SQLAlchemy ORM
             ┌────────┴────────┐
             ▼                 ▼
        MySQL Database      Groq API
```

---

# 🛠 Tecnologías

## Backend

- Python
- FastAPI
- SQLAlchemy
- JWT Authentication
- Uvicorn

---

## Frontend

- React
- JavaScript
- HTML5
- CSS3

---

## Base de Datos

- MySQL
- SQL

---

## Inteligencia Artificial

- Groq API

---

## Herramientas

- Git
- GitHub
- Visual Studio Code
- Postman
- MySQL Workbench

---

# 🎯 Objetivos

- Centralizar la gestión de clientes, proyectos y tareas.
- Automatizar la comunicación mediante Inteligencia Artificial.
- Implementar una arquitectura Cliente-Servidor.
- Desarrollar una API REST segura.
- Gestionar información mediante una base de datos relacional.
- Aplicar buenas prácticas de desarrollo Full Stack.

---

# 💼 Competencias demostradas

Este proyecto evidencia conocimientos en:

- Desarrollo Full Stack
- Arquitectura Cliente-Servidor
- Diseño de APIs REST
- Integración de Inteligencia Artificial
- Autenticación mediante JWT
- SQLAlchemy ORM
- Modelado de Bases de Datos
- React
- FastAPI
- Git & GitHub

---

# 📁 Estructura del Proyecto

```text
CRM-Freelancer

backend/
│
├── app/
├── routers/
├── models/
├── schemas/
├── services/
└── main.py

frontend/
│
├── src/
├── components/
├── pages/
└── App.jsx

database/

docs/

README.md
```

---

# ⚙ Instalación

## Backend

```bash
git clone https://github.com/AlejandraVelezz/crm-freelancer.git

cd crm-freelancer/backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 📡 API REST

| Método | Endpoint | Descripción |
|----------|-----------|------------|
| POST | /login | Inicio de sesión |
| GET | /clientes | Obtener clientes |
| POST | /clientes | Crear cliente |
| GET | /proyectos | Obtener proyectos |
| POST | /proyectos | Crear proyecto |
| GET | /tareas | Obtener tareas |
| POST | /tareas | Crear tarea |
| POST | /ia | Generar correo con IA |

---

# 🚀 Roadmap

- ✅ Autenticación JWT
- ✅ CRUD Clientes
- ✅ CRUD Proyectos
- ✅ CRUD Tareas
- ✅ API REST
- ✅ Integración con IA
- ⬜ Dashboard Analítico
- ⬜ Notificaciones
- ⬜ Docker
- ⬜ Despliegue en la nube

---

# 👩‍💻 Autora

**Alejandra Montoya**

Desarrolladora Full Stack Junior

📧 Contacto mediante LinkedIn

🔗 https://www.linkedin.com/in/alejandra-velez-47560722b/

---

# ⭐ Si este proyecto te resultó interesante...

¡No olvides darle una ⭐ al repositorio!

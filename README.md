# 🛒 Ecommerce de Tecnología

Aplicación web de ecommerce enfocada en la venta de productos tecnológicos, desarrollada con arquitectura full stack separando frontend y backend.

---

## 📌 Descripción del proyecto

Este proyecto consiste en una plataforma de comercio electrónico donde los usuarios pueden explorar productos tecnológicos, agregarlos al carrito y realizar un proceso de compra.

El sistema fue desarrollado como práctica de desarrollo full stack, integrando un frontend moderno con un backend robusto y base de datos relacional.

---

## 🧩 Arquitectura del sistema

El proyecto está dividido en dos repositorios:

* 🔗 **Frontend (React):**
  https://github.com/GiovanniSalazar-n/proyecto-5-backend-con-frontend

* ⚙️ **Backend (Django):**
  https://github.com/GiovanniSalazar-n/proyecto-ecommerce-con-backend-y-frontend

Flujo del sistema:

Frontend → API REST → Base de datos

---

## 🛠️ Tecnologías utilizadas

### Frontend

* React
* JavaScript
* HTML5
* CSS3

### Backend

* Python
* Django
* Django REST Framework



### Herramientas

* Git & GitHub
* Docker (opcional)

---

## ⚙️ Instalación y ejecución

### 1. Clonar repositorios

```bash
git clone https://github.com/GiovanniSalazar-n/proyecto-5-backend-con-frontend
git clone https://github.com/GiovanniSalazar-n/proyecto-ecommerce-con-backend-y-frontend
```

---

### 2. Backend (Django)

```bash
cd backend-ecommerce
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Servidor disponible en:
http://localhost:8000

---

### 3. Frontend (React)

```bash
cd frontend-ecommerce
npm install
npm start
```

Aplicación disponible en:
http://localhost:3000

---

## 🚀 Uso

El sistema permite:

* Registro e inicio de sesión de usuarios
* Visualización de productos
* Agregar productos al carrito
* Proceso de checkout
* Gestión de productos desde backend (admin)

---

## 🧪 Ejemplos de uso

* Un usuario accede al catálogo y selecciona un producto
* Agrega el producto al carrito
* Procede al checkout para finalizar la compra
* El sistema consulta y guarda datos mediante la API

---

## 📌 Notas

Este proyecto fue desarrollado como práctica académica y personal para reforzar habilidades en desarrollo full stack.

---

## 🤝 Contribuciones

Las contribuciones, mejoras o sugerencias son bienvenidas.

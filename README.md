# Gestion de Productos y Usuarios

Proyecto Full Stack para la gestión de productos y usuarios con roles, autenticación y protección de rutas.

## Tecnologías
- **Backend:** Node.js, Express, JWT
- **Frontend:** React, Axios, Context API

## Funcionalidades
- Registro e inicio de sesión de usuarios
- Gestión de roles (admin, cliente, moderador)
- CRUD de productos
- Edición de roles de usuario (solo admin)
- Rutas protegidas y control de acceso
- Modal para creación/edición de productos
- Navbar dinámico según sesión y rol
- Feedback visual (toasts)

## Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/YagoBona/Gestion-Productos-y-Usuarios.git
```

### 2. Backend
```bash
cd backend
npm install
npm start
```

### 3. Frontend
```bash
cd frontend
npm install
npm start
```

## Uso
- Accede a `http://localhost:3000` para la interfaz web.
- El backend corre en `http://localhost:4000`.
- Regístrate, inicia sesión y prueba las funcionalidades según el rol.

## Roles
- **admin:** Acceso total, edición de roles y usuarios.
- **cliente:** Acceso limitado, solo visualización y productos.
- **moderador:** Acceso intermedio.

## Estructura
```
backend/
  src/
    controllers/
    models/
    routes/
    middleware/
frontend/
  src/
    components/
    pages/
    utils/
```

## Autor
Yago Bona


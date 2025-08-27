# Backend Gestión de Roles

## Instalación

1. Instala dependencias:
   ```powershell
   cd backend
   npm install
   ```
2. Configura variables en `.env` (ya creado).
3. Inicia el servidor:
   ```powershell
   npm run dev
   ```

## Endpoints
- `/productos` (protegido, solo admin puede crear/editar/eliminar)
- `/usuarios` (protegido, solo admin puede ver y editar roles)
- `/auth/login` (login)

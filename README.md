# 💌 Experiencia Web Interactiva para Invitación Romántica

Este proyecto es una experiencia cinematográfica interactiva desarrollada en Angular 19+ (Standalone) para el frontend y NestJS para el backend. Su objetivo es realizar una invitación elegante a una cita.

## 🚀 Tecnologías (Stack Aprobado)

**Frontend:**
- Angular (Standalone Components)
- TypeScript
- SCSS
- Angular Material (Datepicker)
- RxJS & Angular Animations
- canvas-confetti

**Backend:**
- Node.js
- NestJS
- PostgreSQL (Supabase)
- TypeORM
- Swagger

## 🛠️ Requisitos Previos

- Node.js (v18+)
- npm
- Base de datos PostgreSQL (ej. Supabase)

## 📦 Instalación

1. Clona este repositorio o asegúrate de tener las carpetas `invitation-app` y `invitation-api`.
2. Frontend:
   ```bash
   cd invitation-app
   npm install
   ```
3. Backend:
   ```bash
   cd invitation-api
   npm install
   ```

## ⚙️ Configuración (Variables de Entorno)

En la carpeta `invitation-api`, crea un archivo `.env` basado en el `.env.example`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=postgres
```

En la carpeta `invitation-app/src/app/config/app.config.ts` puedes modificar todos los textos, animaciones, planes y variables narrativas sin tocar la lógica de los componentes.

## 🏃 Ejecución (Desarrollo)

1. Backend:
   ```bash
   cd invitation-api
   npm run start:dev
   ```
   La API estará en `http://localhost:3000/api/invitations`
   Swagger UI en `http://localhost:3000/api/docs`

2. Frontend:
   ```bash
   cd invitation-app
   npm run start
   ```
   Abre `http://localhost:4200` en tu navegador.

## 🧪 Testing y Build

Para ambos proyectos (`invitation-app` y `invitation-api`), puedes ejecutar:
- `npm run build` (Genera el bundle de producción)
- `npm run test` (Ejecuta los tests unitarios)
- `npm run lint` (Verificación de código)

## 🚢 Deployment

- **Frontend:** Listo para desplegar en [Vercel](https://vercel.com). Simplemente conecta el repositorio GitHub y selecciona el framework Angular.
- **Backend:** Listo para desplegar en [Render](https://render.com). Conecta el repositorio, usa `npm install` como build command y `npm run start:prod` como start command. Asegúrate de configurar las variables de entorno de Supabase.

# Colegio San Marcos API

API REST desarrollada con Node.js, Express y Prisma ORM para la gestión del sistema del Colegio San Marcos.

## Tecnologías utilizadas

- Node.js
- Express 5
- Prisma ORM
- PostgreSQL
- JWT (JSON Web Token)
- bcryptjs
- dotenv

---

## Estructura del proyecto

```
cole_San_Marcos/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── errors/
│   └── utils/
│
├── index.js
├── package.json
└── README.md
```

---

## Arquitectura

El proyecto implementa una arquitectura por capas:

- **Routes**: Define los endpoints.
- **Controllers**: Reciben las solicitudes HTTP.
- **Services**: Contienen la lógica de negocio.
- **Repositories**: Acceso a la base de datos mediante Prisma.
- **Middlewares**: Autenticación, autorización y manejo de errores.
- **Config**: Configuración general de la aplicación.

---

## Instalación

Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al proyecto

```bash
cd cole_San_Marcos
```

Instalar dependencias

```bash
npm install
```

---

## Variables de entorno

Crear un archivo llamado `.env`

Ejemplo:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/colegio"

JWT_SECRET=MiClaveSuperSecreta

PORT=3000

API_KEY=123456789
```

---

## Configuración de Prisma

Generar el cliente de Prisma

```bash
npx prisma generate
```

Ejecutar las migraciones

```bash
npx prisma migrate dev
```

Si la base ya existe

```bash
npx prisma db push
```

---

## Ejecutar el proyecto

Modo desarrollo

```bash
npm run dev
```

---

## Funcionalidades

Actualmente el proyecto incluye:

- Autenticación de usuarios
- Inicio de sesión mediante JWT
- Gestión de alumnos
- Protección de rutas
- Middleware para autenticación
- Middleware para autorización por roles
- Manejo centralizado de errores
- Acceso a PostgreSQL mediante Prisma ORM

---

## Endpoints

### Autenticación

```
POST /auth/login
POST /auth/register
```

### Alumnos

```
GET    /alumnos
GET    /alumnos/:id
POST   /alumnos
PUT    /alumnos/:id
DELETE /alumnos/:id
```

*(Los endpoints pueden variar según la implementación de las rutas.)*

---

## Scripts disponibles

```bash
npm run dev
```

Ejecuta el servidor utilizando:

```
node --watch index.js
```

---

## Dependencias principales

- Express
- Prisma
- PostgreSQL
- bcryptjs
- jsonwebtoken
- dotenv

---

## Requisitos

- Node.js 22 o superior
- PostgreSQL
- npm

---

## Autor

Cristian Vásquez

---

## Licencia

ISC
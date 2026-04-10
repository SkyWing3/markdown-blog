# Diario Minimalista (Markdown Blog)

Una aplicación web de estilo minimalista (inspirada en la estética clara de Apple) que permite escribir, previsualizar y publicar entradas usando herramientas modernas de edición tipo Notion.

El sistema se compone de dos partes:
1. **Frontend:** Una Single Page Application (SPA) construida con React, Vite y herramientas de interfaz modernas.
2. **Backend:** Una API REST desarrollada con NestJS que se conecta a una base de datos PostgreSQL utilizando Prisma ORM.

## Tecnologías Principales

### Frontend
- **React (v19) & Vite (v8):** Núcleo de la aplicación web y empaquetador ultrarrápido.
- **React Router (v7):** Para el enrutamiento de vistas (Home, Create, Detail).
- **Tailwind CSS (v4):** Framework de utilidades CSS para un diseño ágil y responsivo.
- **HeroUI:** Componentes de interfaz modernos y accesibles.
- **BlockNote:** Editor de texto avanzado (WYSIWYG) estilo Notion, que permite comandos con `/` y arrastrar bloques. Traducido completamente al español.
- **React-Markdown & Remark-GFM:** Renderizador de Markdown preciso y seguro para la vista de lectura.
- **Lucide React:** Biblioteca de iconos limpios y vectoriales.

### Backend
- **NestJS (v11):** Framework progresivo de Node.js para construir aplicaciones eficientes y escalables.
- **Prisma ORM (v7):** Herramienta moderna para el modelado, las migraciones y la consulta a la base de datos de manera fuertemente tipada.
- **PostgreSQL:** Sistema de base de datos relacional robusto.
- **pg & @prisma/adapter-pg:** Drivers nativos de PostgreSQL para un rendimiento óptimo en Prisma 7.

---

## Requisitos Previos

Asegúrate de tener instalados los siguientes componentes antes de iniciar el proyecto:
- [Node.js](https://nodejs.org/) (versión recomendada LTS)
- [PostgreSQL](https://www.postgresql.org/) ejecutándose localmente o una base de datos Postgres accesible en la nube.

---

## Configuración y Ejecución

Sigue estos pasos para poner el proyecto en marcha en tu entorno local.

### 1. Configurar la Base de Datos (Backend)

Primero, entra a la carpeta del backend y configura las dependencias.

```bash
cd backend
npm install
```

Crea o edita el archivo `.env` en la ruta `backend/.env` con tus credenciales de PostgreSQL. Por ejemplo:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/blog?schema=public"
```

Aplica el esquema de la base de datos para crear la tabla de los artículos (Posts):

```bash
npx prisma db push
```

*(Opcional: Si prefieres usar migraciones formales, puedes usar `npx prisma migrate dev`)*.

Inicia el servidor en modo desarrollo:

```bash
npm run start:dev
```
El servidor backend estará corriendo en `http://localhost:3000`.

### 2. Configurar la Interfaz (Frontend)

Abre otra terminal, entra a la carpeta del frontend y levanta la interfaz.

```bash
cd frontend
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```
La aplicación frontend se abrirá normalmente en `http://localhost:5173`.

---

## Uso

1. **Visita la página inicial** (`http://localhost:5173`) para ver tu lista de "Artículos".
2. Haz clic en **"Nueva Entrada"** para abrir el editor.
3. El editor te ofrece una experiencia idéntica a Notion: escribe `/` para añadir títulos, listas de tareas, tablas y más. Puedes arrastrar los bloques lateralmente y el texto se traduce internamente de forma automática a Markdown.
4. Presiona **Publicar** para enviarlo a la base de datos PostgreSQL.
5. Selecciona el artículo recién creado en la página inicial para visualizarlo de manera limpia, estructurada y sin los controles de edición. También tendrás la opción de **Eliminar** el post desde ahí.
# EventUni – Gestión de eventos universitarios

Aplicación frontend desarrollada con React para registrar y consultar eventos académicos e inscribir participantes. Incluye una API REST local de demostración mediante JSON Server.

## Requisitos
- Node.js 18 o superior y npm.
- Visual Studio Code (recomendado).

## Instalación y ejecución
1. Descomprime el proyecto y abre la carpeta `eventuni` en Visual Studio Code.
2. Instala dependencias: `npm install`.
3. En una primera terminal ejecuta la API: `npm run server` (disponible en `http://localhost:3001`).
4. En una segunda terminal ejecuta React: `npm run dev`.
5. Abre la dirección que Vite muestra, normalmente `http://localhost:5173`.

## Pruebas y compilación
- Pruebas unitarias/componentes: `npm test`.
- Compilación de producción: `npm run build`.
- Vista previa: `npm run preview`.

## Funcionalidades
- CRUD de eventos: crear, listar, buscar, filtrar, actualizar y eliminar.
- Registro de participantes.
- Inscripción de participantes en eventos.
- Validación de correo duplicado, inscripción duplicada y capacidad máxima.
- Diseño adaptable a escritorio, tablet y móvil.

## API REST de demostración
JSON Server utiliza `db.json` como base de datos local:
- `GET /events`, `POST /events`, `PATCH /events/:id`, `DELETE /events/:id`.
- `GET /participants`, `POST /participants`.
- `GET /registrations`, `POST /registrations`.

La URL base se configura con `VITE_API_URL`. Para conectar un backend institucional real, cambia esta variable y adapta los endpoints y el formato de datos a la especificación del backend. JSON Server es únicamente un servicio simulado para desarrollo y demostración; no sustituye un backend productivo.

## Estructura
```text
src/
  api/             Cliente Axios y servicios REST
  components/      Layout, tarjetas y formularios reutilizables
  pages/           Páginas de eventos y participantes
  __tests__/       Pruebas de componentes
  App.jsx          Rutas principales
  main.jsx         Punto de entrada
  styles.css       Estilos y responsive
```

## Publicar en GitHub
1. Crea un repositorio vacío en GitHub con el nombre `EventUni`.
2. Desde la terminal, dentro de la carpeta del proyecto, ejecuta:
   - `git init`
   - `git add .`
   - `git commit -m "feat: estructura inicial de EventUni"`
   - `git branch -M main`
   - `git remote add origin https://github.com/USUARIO/EventUni.git` (reemplaza `USUARIO` por tu usuario).
   - `git push -u origin main`
3. Para evidenciar el historial de commits, realiza cambios por etapas y registra cada avance con `git add .` y `git commit -m "descripción del cambio"`.

El repositorio remoto debe crearse desde la cuenta GitHub del estudiante. No se ha publicado automáticamente porque requiere autorización y acceso a esa cuenta.

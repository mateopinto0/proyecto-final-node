# Documentación Básica del Proyecto — API REST de Productos

API backend desarrollada en **Node.js** con **ESModules** para la gestión de productos en **Cloud Firestore** y autenticación mediante **JSON Web Tokens (JWT)**.

---

## Tecnologías Utilizadas

* **Node.js y Express:** Entorno de ejecución JavaScript en el servidor y framework web para definir middlewares, enrutamiento modular y respuestas HTTP.
* **Cloud Firestore (Firebase):** Base de datos NoSQL en la nube utilizada para almacenar y consultar documentos de la colección de productos.
* **JSON Web Token (`jsonwebtoken`):** Mecanismo de autenticación sin estado (*stateless*) que emite tokens firmados tras el login y los valida en rutas protegidas mediante `Authorization: Bearer <token>`.
* **CORS (`cors`):** Middleware que habilita peticiones de origen cruzado desde clientes web o herramientas externas.
* **Body Parser (`body-parser`):** Middleware encargado de parsear el cuerpo de las peticiones entrantes en formato JSON.
* **Dotenv (`dotenv`):** Carga variables de entorno desde `.env` hacia `process.env` para mantener secretos y configuraciones fuera del código fuente.
* **Vercel:** Plataforma de despliegue utilizada para publicar la API en un entorno serverless (con exportación de `app` y reglas de enrutamiento).

---

## Enfoques de Arquitectura y Diseño

### 1. Arquitectura en Capas

El proyecto separa responsabilidades en carpetas dentro de `src/` para facilitar su mantenimiento y corrección:

* **Rutas (`src/routes/`):** Definen los puntos de entrada HTTP (`/auth` y `/api/products`) y conectan cada endpoint con su controlador y middlewares correspondientes.
* **Controladores (`src/controllers/`):** Reciben `req` y `res`, validan datos básicos de la petición HTTP, invocan a los servicios y devuelven los códigos de estado correspondientes.
* **Servicios (`src/services/`):** Concentran la lógica de negocio (validación de credenciales y firma de JWT en autenticación; operaciones de negocio y persistencia en productos).
* **Modelos (`src/models/`):** Estructuran y mapean los datos de los productos hacia o desde los documentos de Firestore.
* **Middlewares (`src/middlewares/`):** Interceptan peticiones para aplicar reglas transversales, como la verificación del token JWT en rutas protegidas.
* **Configuración (`src/config/`):** Centraliza la inicialización de la conexión con Firebase/Firestore.

### 2. Autenticación y Control de Acceso

* El endpoint **`POST /auth/login`** autentica al usuario y devuelve un token JWT.
* Las lecturas públicas (como listar productos o consultar uno por ID) permanecen accesibles, mientras que las operaciones de escritura o borrado (como crear o eliminar productos) pasan por el middleware de autenticación JWT antes de llegar al controlador/servicio.

### 3. Gestión Segura de Credenciales y Entorno

* Los valores sensibles (`JWT_SECRET`, credenciales de acceso y claves de Firebase) se gestionan mediante variables de entorno (`.env` en desarrollo local y variables de entorno del proveedor en el despliegue).
* El archivo `.gitignore` excluye `.env` y `node_modules/` del control de versiones, apoyándose en `.env.example` como referencia de las variables requeridas.

### 4. Compatibilidad Local y Despliegue

* `index.js` centraliza la configuración de middlewares, el montaje de rutas y el manejo de rutas inexistentes (`404`).
* El código contempla tanto la ejecución local (`npm run start` con `process.env.PORT || 3000`) como el entorno de despliegue exportando la instancia de Express (`export default app`).
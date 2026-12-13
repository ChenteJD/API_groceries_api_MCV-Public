![API de Tienda de Abarrotes](portada-api-tienda.webp)

# API de Tienda de Abarrotes

API REST en Node.js con Express y MongoDB para llevar el control de una tienda de abarrotes: productos, clientes y empleados. Es la API que consume la PWA de la tienda.

Está organizada con el patrón MVC: las rutas reciben la petición, los controladores la atienden, los DAOs hablan con la base de datos y los modelos definen cómo se guarda cada cosa.

## Qué hace

- **Productos:** ver todos, ver uno por código de barras, agregar, actualizar y eliminar. Cada producto tiene código de barras, descripción, marca, categoría, costo, precio, stock y fecha de caducidad.
- **Clientes:** ver todos, ver uno por su ID, agregar, actualizar y eliminar. Cada cliente tiene nombre, apellidos, dirección, teléfono, cumpleaños, correo y si está activo.
- **Empleados:** ver todos, ver uno por su ID, agregar, actualizar y eliminar. Cada empleado tiene nombre, apellidos, dirección, teléfono, cumpleaños, sueldo, correo y si está activo.

## Endpoints

La API corre por defecto en `http://localhost:3000`.

| Recurso | Método | Ruta | Qué hace |
|---|---|---|---|
| Productos | GET | `/api/products/getAll` | Lista todos los productos |
| Productos | POST | `/api/products/insertOne` | Agrega un producto |
| Productos | GET | `/api/products/getOne/:barcode` | Busca un producto por código de barras |
| Productos | PUT | `/api/products/updateOne/:barcode` | Actualiza un producto |
| Productos | DELETE | `/api/products/deleteOne/:barcode` | Elimina un producto |
| Clientes | GET | `/api/customers/getAll` | Lista todos los clientes |
| Clientes | POST | `/api/customers/insertOne` | Agrega un cliente |
| Clientes | GET | `/api/customers/getOne/:id` | Busca un cliente por su ID |
| Clientes | PUT | `/api/customers/updateOne/:id` | Actualiza un cliente |
| Clientes | DELETE | `/api/customers/deleteOne/:id` | Elimina un cliente |
| Empleados | GET | `/api/employes/getAll` | Lista todos los empleados |
| Empleados | POST | `/api/employes/insertOne` | Agrega un empleado |
| Empleados | GET | `/api/employes/getOne/:id` | Busca un empleado por su ID |
| Empleados | PUT | `/api/employes/updateOne/:id` | Actualiza un empleado |
| Empleados | DELETE | `/api/employes/deleteOne/:id` | Elimina un empleado |

Ejemplo para agregar un producto:

```bash
curl -X POST http://localhost:3000/api/products/insertOne \
  -H "Content-Type: application/json" \
  -d '{"barcode":"7501234567890","description":"Refresco de cola 600 ml","brand":"Cola","category":"Bebidas","cost":12,"price":18,"stock":24}'
```

## Cómo instalarla

Necesitas tener Node.js instalado y una base de datos MongoDB (puede ser MongoDB Atlas o una local).

```bash
npm install
```

## Cómo configurarla con tu propia URI de MongoDB

1. Copia el archivo de ejemplo a `.env`:

```bash
cp .env.example .env
```

2. Abre el `.env` y pon ahí tu URI de MongoDB en `MONGODB_URI`. Ahí va tu URI de MongoDB, con tu usuario, tu contraseña y tu base de datos. Nunca escribas tu URI directamente en el código.

```env
MONGODB_URI=mongodb+srv://TU_USUARIO:TU_CONTRASEÑA@TU_CLUSTER.mongodb.net/TU_BASE_DE_DATOS
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

3. El archivo `.env` ya está en el `.gitignore`, así que no se sube a GitHub.

## Cómo correrla

Para desarrollo (se reinicia solo cuando cambias algo):

```bash
npm run dev
```

Para correrla normal:

```bash
npm start
```

Si todo sale bien verás en la consola que la base de datos ya está jalando y en qué puerto corre el servidor.

## Tecnologías

- Node.js + Express 5
- MongoDB con Mongoose
- Morgan (para ver las peticiones en consola)
- CORS
- dotenv (para las variables de entorno)

## Nota de seguridad

Esta API es un proyecto de práctica y **no tiene autenticación**: cualquiera que pueda llegar al servidor puede ver, agregar, actualizar y eliminar datos. Además, por defecto acepta peticiones de cualquier origen (CORS abierto) para desarrollo local. No la expongas tal cual en internet con datos reales: ponle autenticación, restringe el `CORS_ORIGIN` a la dirección de tu PWA y usa una contraseña de MongoDB solo para esta API.

# Guia de arranque: tu API principal en Express

Esta ruta usa las carpetas `api-express/` y `servicio-auxiliar/` de este
mismo repositorio. Ya traen el servidor, el Basic Auth y los patrones
marcados: tu trabajo es tu dominio, tus tablas y tus consultas.

Te lo digo claro desde ahorita: en esta ruta, la conexion a la base de
datos y el despliegue de Node son cosas nuevas para ti. Por eso el orden
de esta guia es que primero funcione todo con datos de ejemplo y hasta el
final conectes MySQL. Asi nunca te quedas sin nada que mostrar.

## 1. Prepara los dos proyectos

```
cd api-express
npm install

cd ../servicio-auxiliar
npm install
```

## 2. Corre los dos servicios (dos terminales)

```
cd servicio-auxiliar
node app.js

cd api-express
node app.js
```

El auxiliar corre en el puerto 3001 y la API en el 3000. Prueba en el
navegador o en Postman: `http://localhost:3000/` te dice que el servicio
esta ok, y `http://localhost:3000/api/recurso` responde los datos de
ejemplo.

## 3. Cambia el ejemplo por tu dominio

En `api-express/app.js`:

1. Renombra las rutas `/api/recurso` por las de tu recurso.
2. Completa los bloques marcados TU TURNO siguiendo los patrones:
   el GET por id con su 404, el GET de la relacion 1 a muchos y el POST.
3. El POST lleva `basicAuth` como segundo argumento. No lo quites: las
   credenciales salen de las variables API_USER y API_PASS.
4. En `servicio-auxiliar/app.js`, cambia la regla del ejemplo (los
   descuentos) por la regla de tu dominio.

## 4. Tu API con el auxiliar

El GET de ejemplo ya viene conectado: fijate en la funcion
`conDescuento()` del `app.js` de tu API. Con `fetch` le pide el
descuento al auxiliar (su URL sale de la variable AUX_URL) dentro de
un try/catch, y el precio final queda dentro del JSON que responde
tu API. Cuando un endpoint tuyo necesite un dato del auxiliar, copia
ese mismo patron. Si el auxiliar no responde, tu API responde sin
ese dato y ya, no truena.

La prueba de que quedo bien: apaga el auxiliar y tu API tiene que seguir
respondiendo; prendelo y el dato del auxiliar tiene que venir en la
respuesta.

## 5. Crea tu MySQL y tus tablas

En Railway, en tu proyecto, crea el servicio de MySQL, igual que en la
Unidad 2, nomas que ahora el que se conecta es Node. Crea tus dos tablas:
la del padre y la del hijo con su llave foranea. Por ejemplo:

```sql
CREATE TABLE categorias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);
```

Ajusta los nombres y los campos a tu dominio, y mete algunos datos de
prueba.

## 6. Conecta la API a MySQL

1. Copia `.env.example` como `.env` y llena DB_HOST, DB_PORT, DB_USER,
   DB_PASS y DB_NAME con los datos de tu MySQL de Railway.
2. En cada endpoint, cambia los datos de ejemplo por la consulta, como
   marca el patron en `app.js`:

```js
const pool = require("./db");
const [filas] = await pool.query("SELECT * FROM productos");
res.json(filas);
```

Para el GET por id, la consulta lleva el parametro con signo de
interrogacion. Ese signo no es decoracion: protege de inyeccion SQL.
Usalo siempre.

```js
const [filas] = await pool.query(
  "SELECT * FROM productos WHERE id = ?", [id]);
if (filas.length === 0) {
  return res.status(404).json({ message: "No encontrado" });
}
res.json(filas[0]);
```

Y para el POST:

```js
const [resultado] = await pool.query(
  "INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)",
  [nombre, precio, categoriaId]);
res.status(201).json({ id: resultado.insertId, nombre, precio, categoriaId });
```

## 7. Despliegue en Railway

Esto va por cada servicio, la API y el auxiliar, por separado:

1. Sube la carpeta a GitHub. El `.env` no se sube.
2. En Railway: New -> GitHub Repo, y eliges el repositorio.
3. En las Variables del servicio de la API pon: API_USER, API_PASS,
   AUX_URL (la URL publica de tu auxiliar) y las DB_* de tu MySQL.
4. En Settings -> Networking genera el dominio publico.
5. Railway levanta tu servicio con `npm start` y le asigna el puerto en
   la variable PORT. Por eso en el codigo el puerto se lee de
   `process.env.PORT` y no va fijo.

La prueba final es en Postman contra tu URL publica: GET lista -> 200,
GET por id -> 200 y su 404, GET de la relacion, POST sin auth -> 401,
POST con clave mala -> 401, POST con clave buena -> 201, y el dato del
auxiliar presente en la respuesta.

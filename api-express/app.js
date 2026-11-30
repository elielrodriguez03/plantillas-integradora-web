// ============================================================
//  API PRINCIPAL: ARRANQUE (Express)
//
//  Ya trae funcionando:
//    - El servidor y la ruta de salud.
//    - El middleware de Basic Auth (plomeria, no se modifica).
//    - Un endpoint GET de ejemplo con el patron completo
//      (consulta a la BD, respuesta JSON).
//    - La conexion con el servicio auxiliar, aplicada en ese
//      GET: cada elemento sale con su precio final.
//
//  Tu trabajo, en orden:
//    1. Cambia "recurso" por TU recurso en las rutas.
//    2. Crea tus tablas en MySQL (tu entidad y su relacion
//       1 a muchos) y ajusta las consultas SQL marcadas.
//    3. Completa el GET por id, el GET de la relacion y el
//       POST siguiendo los patrones marcados.
//    4. En tus endpoints, aplica el mismo patron de conexion
//       con el auxiliar que trae el GET de ejemplo.
//
//  Si todavia no conectas la BD, el GET de ejemplo trae datos
//  de muestra en memoria para que puedas avanzar con el resto.
//  La entrega final SI debe consultar MySQL.
// ============================================================

const express = require("express");
const app = express();

// Railway asigna el puerto en PORT. En local usamos el 3000.
const PORT = process.env.PORT || 3000;

// La URL de tu servicio auxiliar (en Railway, su URL publica).
const AUX_URL = process.env.AUX_URL || "http://localhost:3001";

// Usuario y contrasena del Basic Auth: variables de entorno.
const API_USER = process.env.API_USER || "admin";
const API_PASS = process.env.API_PASS || "1234";

app.use(express.json());

// ---------------- Basic Auth (plomeria, no se modifica) ----------------
// Protege SOLO los endpoints donde lo pongas como segundo
// argumento, ej: app.post("/api/recurso", basicAuth, ...)
// Sin credenciales o con credenciales malas -> 401.
function basicAuth(req, res, next) {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Basic ")) {
    return res.status(401).json({ message: "Falta autenticacion" });
  }

  const decoded = Buffer.from(header.slice(6), "base64").toString();
  const [user, pass] = decoded.split(":");

  if (user !== API_USER || pass !== API_PASS) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  next();
}

// ---------------- Ruta de salud ----------------
app.get("/", (req, res) => {
  res.json({ servicio: "api-principal", estado: "ok" });
});

// ---------------- GET lista (ejemplo con patron completo) ----------------
// Patron de un endpoint que consulta la BD:
//   1. Requiere el pool de db.js
//   2. La funcion es async porque la consulta tarda
//   3. await pool.query(...) devuelve [filas, ...]
//   4. Se responde el arreglo de filas en JSON
//
// Por ahora responde datos de muestra. Cuando tus tablas existan,
// borra los datos de muestra y descomenta la consulta.
//
// Ademas, este ejemplo YA trae la conexion con el servicio
// auxiliar: cada elemento pasa por conDescuento() antes de
// responderse, y sale con precioFinal y descuentoPorcentaje.

// Le pregunta al servicio auxiliar el descuento de UN elemento
// y devuelve el elemento con dos campos mas: precioFinal y
// descuentoPorcentaje. Si el auxiliar no responde, el elemento
// sale con su precio normal (la API no truena por el auxiliar).
async function conDescuento(elemento) {
  const resultado = {
    ...elemento,
    precioFinal: elemento.precio,
    descuentoPorcentaje: 0
  };

  try {
    const url = AUX_URL + "/api/descuento?precio=" + elemento.precio
      + "&categoria=" + encodeURIComponent(elemento.categoria);
    const respuesta = await fetch(url);
    if (respuesta.ok) {
      const datos = await respuesta.json();
      resultado.precioFinal = datos.precioFinal;
      resultado.descuentoPorcentaje = datos.porcentaje;
    }
  } catch (error) {
    // El auxiliar no respondio: se queda el precio normal.
    resultado.aviso = "Servicio de descuentos no disponible";
  }

  return resultado;
}

app.get("/api/recurso", async (req, res) => {
  // const pool = require("./db");
  // const [filas] = await pool.query("SELECT * FROM tu_tabla");
  // res.json(filas);

  const datosMuestra = [
    { id: 1, nombre: "Ejemplo 1", precio: 500, categoria: "Electronica" },
    { id: 2, nombre: "Ejemplo 2", precio: 300, categoria: "Hogar" }
  ];

  const lista = [];
  for (const elemento of datosMuestra) {
    lista.push(await conDescuento(elemento));
  }
  res.json(lista);
});

// --------------------------------------------------------
//  TU TURNO: GET /api/recurso/:id
//  Pasos:
//    1. const id = parseInt(req.params.id);
//    2. Consulta por id. Si no hay filas -> 404 con mensaje.
//    3. Si hay, responde la fila.
//  Recuerda: esta ruta va DESPUES de cualquier ruta fija
//  del mismo nivel (ej. /api/recurso/buscar).
// --------------------------------------------------------

// --------------------------------------------------------
//  TU TURNO: GET de la relacion 1 a muchos
//  Ejemplos: /api/categorias/:id/productos
//            /api/autores/:id/libros
//  Pasos:
//    1. Busca el padre por id. Si no existe -> 404.
//    2. Consulta los hijos con WHERE padre_id = id.
//    3. Responde el arreglo de hijos.
// --------------------------------------------------------

// --------------------------------------------------------
//  TU TURNO: POST /api/recurso  (con basicAuth)
//  Patron:
//    app.post("/api/recurso", basicAuth, async (req, res) => {
//      1. Lee y valida req.body: si falta un dato -> 400.
//      2. INSERT en tu tabla.
//      3. Responde 201 con el objeto creado.
//    });
// --------------------------------------------------------

// --------------------------------------------------------
//  CONEXION CON EL SERVICIO AUXILIAR
//  Ya viene aplicada en el GET de ejemplo de arriba: la
//  funcion conDescuento() le pregunta al auxiliar con fetch
//  (la URL sale de AUX_URL) dentro de un try/catch, y si el
//  auxiliar no responde, el elemento sale con su precio
//  normal. Cuando un endpoint tuyo necesite un dato del
//  auxiliar, copia ese mismo patron.
// --------------------------------------------------------

app.listen(PORT, () => {
  console.log("API principal corriendo en el puerto " + PORT);
});

// ============================================================
//  SERVICIO AUXILIAR: ARRANQUE (Express)
//
//  Este servicio tiene UNA sola responsabilidad: una regla o
//  un calculo de tu dominio. NO tiene base de datos y NO habla
//  con el bot: solo le contesta a tu API principal.
//
//  Ejemplos de responsabilidad segun tu dominio:
//    - Tienda:     descuentos por categoria
//    - Biblioteca: multa por dias de atraso
//    - Cafeteria:  costo de envio por zona
//    - Gimnasio:   calorias estimadas por rutina
//
//  El endpoint de ejemplo ya funciona. Tu trabajo es cambiar
//  la regla de adentro por la de TU dominio.
// ============================================================

const express = require("express");
const app = express();

// Railway asigna el puerto en PORT. En local usamos el 3001
// para no chocar con la API principal.
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Ruta de salud.
app.get("/", (req, res) => {
  res.json({ servicio: "auxiliar", estado: "ok" });
});

// --------------------------------------------------------
//  EJEMPLO: GET /api/descuento?precio=500&categoria=Electronica
//  -> { precio: 500, categoria: "Electronica",
//       porcentaje: 10, precioFinal: 450 }
//
//  Patron de un endpoint del auxiliar:
//    1. Lee los datos de req.query (o de req.body en un POST).
//    2. Si falta un dato o no es valido -> 400.
//    3. Aplica TU regla.
//    4. Responde el resultado en JSON.
// --------------------------------------------------------
const DESCUENTOS = {
  "Electronica": 10,
  "Hogar": 5,
  "Deportes": 15
};

app.get("/api/descuento", (req, res) => {
  const precio = parseFloat(req.query.precio);
  const categoria = req.query.categoria || "";

  if (isNaN(precio)) {
    return res.status(400).json({ message: "El precio es requerido y debe ser numerico" });
  }

  // -> TU REGLA VA AQUI (este es solo el ejemplo)
  const porcentaje = DESCUENTOS[categoria] || 0;
  const precioFinal = Math.round(precio * (1 - porcentaje / 100) * 100) / 100;

  res.json({
    precio: precio,
    categoria: categoria,
    porcentaje: porcentaje,
    precioFinal: precioFinal
  });
});

app.listen(PORT, () => {
  console.log("Servicio auxiliar corriendo en el puerto " + PORT);
});

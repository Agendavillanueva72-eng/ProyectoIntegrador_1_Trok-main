const functions = require("firebase-functions");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");

const db = getFirestore();

exports.productosMasVendidos = functions.https.onCall(async (data, context) => {
  if (!data.fechaInicio || !data.fechaFin) {
    throw new functions.https.HttpsError(
        "invalid-argument",
        "La función debe ser llamada con fechaInicio y fechaFin.",
    );
  }

  const fechaInicio = Timestamp.fromDate(new Date(data.fechaInicio));
  const fechaFin = Timestamp.fromDate(new Date(data.fechaFin));

  const ventasRef = db.collection("ventas");
  const snapshot = await ventasRef
      .where("fecha", ">=", fechaInicio)
      .where("fecha", "<=", fechaFin)
      .get();

  const productos = {};

  snapshot.forEach((doc) => {
    const venta = doc.data();
    const productosVendidos = venta.productosVendidos || [];

    for (const p of productosVendidos) {
      const id = p.productoId;
      if (!productos[id]) {
        productos[id] = {
          nombre: p.nombre || "Sin Nombre",
          cantidadVendida: 0,
        };
      }
      productos[id].cantidadVendida += p.cantidad || 0;
    }
  });

  const resultado = Object.keys(productos).map((id) => ({
    id: id,
    nombre: productos[id].nombre,
    vendidos: productos[id].cantidadVendida,
  }));

  return resultado
      .sort((a, b) => b.vendidos - a.vendidos)
      .slice(0, 10);
});

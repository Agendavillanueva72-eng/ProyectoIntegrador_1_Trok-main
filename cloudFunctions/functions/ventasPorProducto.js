const functions = require("firebase-functions");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");

const db = getFirestore();

exports.ventasPorProducto = functions.https.onCall(async (data, context) => {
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
          vecesVendido: 0,
          montoTotal: 0,
        };
      }
      productos[id].vecesVendido += p.cantidad || 0;
      productos[id].montoTotal += p.subtotal || 0;
    }
  });

  const resultado = Object.keys(productos).map((id) => ({
    id: id,
    nombre: productos[id].nombre,
    vecesVendido: productos[id].vecesVendido,
    montoTotal: productos[id].montoTotal,
  }));

  return resultado
      .sort((a, b) => b.montoTotal - a.montoTotal)
      .slice(0, 10);
});

const functions = require("firebase-functions");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");

const db = getFirestore();

exports.ventasPorCliente = functions.https.onCall(async (data, context) => {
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

  const clientes = {};

  snapshot.forEach((doc) => {
    const venta = doc.data();
    const clienteId = venta.clienteId || "CLIENTE_GENERICO";
    const clienteNombre = venta.clienteNombre || "Cliente Genérico";

    if (!clientes[clienteId]) {
      clientes[clienteId] = {
        nombre: clienteNombre,
        totalCompras: 0,
        montoAcumulado: 0,
      };
    }

    clientes[clienteId].totalCompras += 1;
    clientes[clienteId].montoAcumulado += venta.montoTotal || 0;
  });

  const resultado = Object.keys(clientes).map((id) => ({
    id: id,
    nombre: clientes[id].nombre,
    totalCompras: clientes[id].totalCompras,
    montoAcumulado: clientes[id].montoAcumulado,
  }));

  return resultado.sort((a, b) => b.montoAcumulado - a.montoAcumulado);
});


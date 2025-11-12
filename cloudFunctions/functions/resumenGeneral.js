const functions = require("firebase-functions");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");

const db = getFirestore();

exports.resumenGeneral = functions.https.onCall(async (data, context) => {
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

  if (snapshot.empty) {
    return {totalVentas: 0, montoTotal: 0, promedio: 0};
  }

  let totalVentas = 0;
  let montoTotal = 0;

  snapshot.forEach((doc) => {
    const venta = doc.data();
    totalVentas += 1;
    montoTotal += venta.montoTotal || 0;
  });

  const promedio = totalVentas > 0 ? montoTotal / totalVentas : 0;

  return {totalVentas, montoTotal, promedio};
});

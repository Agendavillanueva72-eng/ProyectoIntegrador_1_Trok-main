const functions = require("firebase-functions");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");

const db = getFirestore();

// Helper para convertir CUALQUIER fecha a un objeto Date
const parseDate = (fechaInput) => {
  if (!fechaInput) return new Date(); // Fallback por si no hay fecha
  if (fechaInput.toDate) return fechaInput.toDate(); // Si es Timestamp
  return new Date(fechaInput); // Si es String u otra cosa
};

exports.ventasPorMes = functions.https.onCall(async (data, context) => {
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

  const meses = {};

  snapshot.forEach((doc) => {
    const venta = doc.data();
    // ¡Usamos el helper!
    const fecha = parseDate(venta.fecha);

    const mesClave = `${fecha.getFullYear()}-${String(
        fecha.getMonth() + 1,
    ).padStart(2, "0")}`;

    if (!meses[mesClave]) {
      meses[mesClave] = {totalVentas: 0, montoTotal: 0};
    }

    meses[mesClave].totalVentas += 1;
    meses[mesClave].montoTotal += venta.montoTotal || 0;
  });

  const resultado = Object.keys(meses).map((mes) => ({
    mes: mes,
    totalVentas: meses[mes].totalVentas,
    montoTotal: meses[mes].montoTotal,
  }));

  return resultado.sort((a, b) => a.mes.localeCompare(b.mes));
});

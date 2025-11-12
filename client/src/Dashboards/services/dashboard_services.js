import { getFunctions, httpsCallable } from "firebase/functions";
import { app } from "../../firebase";

const functions = getFunctions(app);

// Simplemente reenviamos el objeto 'fechas' directamente.
// 'fechas' ya tiene la forma { fechaInicio: "...", fechaFin: "..." }

const getVentas = (fechas) => {
  const callCloudFunction = httpsCallable(functions, "ventasPorMes");
  return callCloudFunction(fechas); // Pasamos 'fechas' directamente
};

const getProductos = (fechas) => {
  const callCloudFunction = httpsCallable(functions, "productosMasVendidos");
  return callCloudFunction(fechas);
};

const getClientes = (fechas) => {
  const callCloudFunction = httpsCallable(functions, "ventasPorCliente");
  return callCloudFunction(fechas);
};

const getCotizaciones = (fechas) => {
  const callCloudFunction = httpsCallable(functions, "resumenGeneral");
  return callCloudFunction(fechas);
};

const getCreditos = (fechas) => {
  // (Asegúrate de tener una CF para créditos, 
  // aquí usamos 'resumenGeneral' como ejemplo)
  const callCloudFunction = httpsCallable(functions, "resumenGeneral");
  return callCloudFunction(fechas);
};

export const dashboardService = {
  getClientes,
  getProductos,
  getVentas,
  getCotizaciones,
  getCreditos,
};
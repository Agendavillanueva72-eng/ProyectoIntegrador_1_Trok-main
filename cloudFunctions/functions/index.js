const {initializeApp} = require("firebase-admin/app");
/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

// Inicializa Firebase Admin para acceder a Firestore
initializeApp();

// Control de costos: máximo 10 instancias por función
setGlobalOptions({maxInstances: 10});

// Función de ejemplo HTTP (comentada)
exports.helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", {structuredData: true});
  response.send("Hello from Firebase!");
});

// Funciones de análisis de ventas
exports.resumenGeneral = require("./resumenGeneral").resumenGeneral;
exports.ventasPorCliente = require("./ventasPorCliente").ventasPorCliente;
exports.ventasPorProducto = require("./ventasPorProducto").ventasPorProducto;
exports.ventasPorMes = require("./ventasPorMes").ventasPorMes;
exports.productosMasVendidos =
  require("./productosMasVendidos").productosMasVendidos;

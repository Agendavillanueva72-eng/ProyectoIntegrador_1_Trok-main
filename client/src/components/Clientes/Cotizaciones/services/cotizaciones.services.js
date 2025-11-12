import {
  collection,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
  getDocs,
  where,
  query,
} from "firebase/firestore";
import { db } from "../../../../firebase";
import { Cotizacion } from "../models/Cotizacion";
import { CrearCotizacionSchema } from "../schemas/cotizacion.schemas";

class CotizacionesService {
  constructor() {
    this.collectionName = "cotizaciones";
  }

async traerDocs(clienteId) {
  try {
    //  Creamos una query filtrando por clienteId
    const q = query(
      collection(db, this.collectionName),
      where("clienteId", "==", clienteId)
    );

    const snapshot = await getDocs(q);

    //  Convertimos los documentos en objetos JS
    const cotizaciones = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        productos: Array.isArray(data.productos) ? data.productos : [],
      };
    });

    return cotizaciones;
  } catch (error) {
    console.error("Error al traer cotizaciones del cliente:", error);
    throw error;
  }
}


  async crear(datos) {

    try {
      const datosValidados = CrearCotizacionSchema.parse(datos);
      const cotizacion = Cotizacion.crear(datosValidados);

      const docRef = await addDoc(collection(db, this.collectionName), {
        ...cotizacion.toFirestore(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      return { id: docRef.id, ...cotizacion };
    } catch (error) {
      if (error.name === "ZodError") {
        throw new Error(`Datos inválidos:${error}`);
      }
      throw error;
    }
  }

  async actualizar(id, datos) {
    try {
      const datosValidados = CrearCotizacionSchema.partial().parse(datos);
      const docRef = doc(db, this.collectionName, id);

      await updateDoc(docRef, {
        ...datosValidados,
        updatedAt: serverTimestamp(),
      });

      return { id, ...datosValidados };
    } catch (error) {
      if (error.name === "ZodError") {
        throw new Error(
          `Datos inválidos: ${error.errors.map((e) => e.message).join(", ")}`
        );
      }
      throw error;
    }
  }
}

export const cotizacionesService = new CotizacionesService();

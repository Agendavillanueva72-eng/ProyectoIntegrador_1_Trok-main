// src/features/cotizaciones/hooks/useCotizaciones.js
import { useState, useCallback } from "react";
import { cotizacionesService } from "../services/cotizaciones.services";

export function useCotizaciones() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const crearCotizacion = useCallback(async (datos) => {
    setLoading(true);
    setError(null);
    try {
      const cotizacion = await cotizacionesService.crear(datos);
      return cotizacion;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const traerCotizaciones = useCallback(async (clienteId) => {
    setLoading(true);
    setError(null);

    try {
      const cotizaciones = await cotizacionesService.traerDocs(clienteId);
      console.log(cotizaciones)
      return cotizaciones;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const actualizarCotizacion = useCallback(async (id, datos) => {
    setLoading(true);
    setError(null);
    try {
      const cotizacion = await cotizacionesService.actualizar(id, datos);
      return cotizacion;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);



  return {
    traerCotizaciones,
    crearCotizacion,
    actualizarCotizacion,
    loading,
    error,
  };
}

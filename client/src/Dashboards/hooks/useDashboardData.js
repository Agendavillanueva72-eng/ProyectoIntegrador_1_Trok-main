import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services/dashboard_services.js";

// Creamos un helper para no repetir la lógica
const useDashboardQuery = (queryKey, queryFn, fechas) => {
  const fechasValidas = !!(fechas && fechas.fechaInicio && fechas.fechaFin);

  return useQuery({
    // El queryKey ahora incluye las fechas de forma segura
    queryKey: [queryKey, fechas?.fechaInicio, fechas?.fechaFin],
    
    // queryFn solo se llama si 'enabled' es true
    queryFn: () => queryFn(fechas),
    
    // --- ¡LA LÍNEA CLAVE! ---
    // 'enabled' le dice a TanStack Query:
    // "No ejecutes esta consulta hasta que 'fechasValidas' sea 'true'"
    enabled: fechasValidas,
  });
};

// Ahora nuestros hooks son más limpios y seguros
export const useVentasData = (fechas) => {
  return useDashboardQuery(
    "ventasDashboard", 
    dashboardService.getVentas, 
    fechas
  );
};

export const useProductosData = (fechas) => {
  return useDashboardQuery(
    "productosDashboard", 
    dashboardService.getProductos, 
    fechas
  );
};

export const useClientesData = (fechas) => {
  return useDashboardQuery(
    "clientesDashboard", 
    dashboardService.getClientes, 
    fechas
  );
};

export const useCotizacionesData = (fechas) => {
  return useDashboardQuery(
    "cotizacionesDashboard", 
    dashboardService.getCotizaciones, 
    fechas
  );
};

export const useCreditosData = (fechas) => {
  return useDashboardQuery(
    "creditosDashboard", 
    dashboardService.getCreditos, 
    fechas
  );
};
import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import { useCotizacionesData } from "../hooks/useDashboardData";

export function CotizacionChart({ fechas }) {
  const { data, isLoading, isError, error } = useCotizacionesData(fechas);

  const ChartTitle = () => (
    <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 16px 0", color: "#333" }}>
      Resumen General
    </h3>
  );

  if (isLoading) {
    return (
      <>
        <ChartTitle />
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p>Cargando datos...</p>
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <ChartTitle />
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p>Error: {error.message}</p>
        </div>
      </>
    );
  }

  // --- LA SOLUCIÓN (para un objeto) ---
  // Convertimos el objeto {totalVentas: 10, ...} en un array [{totalVentas: 10, ...}]
  const chartData = data ? [data] : [];

  return (
    <>
      <ChartTitle />
      <ResponsiveContainer>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="totalVentas" /> 
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="montoTotal" barSize={20} fill="#2196f3" />
          <Line type="monotone" dataKey="promedio" stroke="#0d47a1" />
        </ComposedChart>
      </ResponsiveContainer>
    </>
  );
}
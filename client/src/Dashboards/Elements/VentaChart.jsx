import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { useVentasData } from "../hooks/useDashboardData";

export function VentaChart({ fechas }) {
  const { data, isLoading, isError, error } = useVentasData(fechas);

  const ChartTitle = () => (
    <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 16px 0", color: "#333" }}>
      Ventas por Mes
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

  // --- LA SOLUCIÓN ---
  const chartData = data || [];

  return (
    <>
      <ChartTitle />
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mes" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="montoTotal" stroke="#1976d2" />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}
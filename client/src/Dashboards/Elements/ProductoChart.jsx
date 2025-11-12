import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useProductosData } from "../hooks/useDashboardData";

export function ProductoChart({ fechas }) {
  const { data, isLoading, isError, error } = useProductosData(fechas);

  const ChartTitle = () => (
    <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 16px 0", color: "#333" }}>
      Productos Más Vendidos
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
        <BarChart data={chartData}>
          <XAxis dataKey="nombre" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="vendidos" fill="#00bfa5" />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}
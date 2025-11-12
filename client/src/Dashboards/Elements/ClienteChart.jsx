import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useClientesData } from "../hooks/useDashboardData";

export function ClienteChart({ fechas }) {
  const { data, isLoading, isError, error } = useClientesData(fechas);
  const COLORS = ["#4caf50", "#e57373"];

  // Título estándar
  const ChartTitle = () => (
    <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 16px 0", color: "#333" }}>
      Estado de Clientes
    </h3>
  );

  // Fallback si está cargando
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

  // Fallback si hay un error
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

  // --- ¡ESTA ES LA LÍNEA DE LA SOLUCIÓN! ---
  // Si 'data' es 'undefined', usamos un array vacío '[]' en su lugar.
  const chartData = data || [];

  return (
    <>
      <ChartTitle />
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData} // <-- Usamos chartData (que nunca es undefined)
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {/* Ahora 'chartData.map' es seguro porque es un array vacío */}
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </>
  );
}
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { useClientesData } from "../hooks/useDashboardData"; // Usamos Clientes

export function CreditoChart({ fechas }) {
  // Usamos el hook de Clientes, que trae el monto por cliente
  const { data, isLoading, isError, error } = useClientesData(fechas);

  const ChartTitle = () => (
    <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 16px 0", color: "#333" }}>
      Monto Acumulado por Cliente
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
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nombre" /> 
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="montoAcumulado"
            stroke="#ff9800"
            fill="#ffe0b2"
          />
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
}
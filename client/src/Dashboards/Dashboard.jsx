import { useState } from "react";
import { VentaChart } from "./Elements/VentaChart";
import { ProductoChart } from "./Elements/ProductoChart";
import { ClienteChart } from "./Elements/ClienteChart";
import { CreditoChart } from "./Elements/CreditoChart";
import { CotizacionChart } from "./Elements/CotizacionChart";

// Helper para obtener fechas por defecto (ej. últimos 30 días)
const getFechasIniciales = () => {
  const fechaFin = new Date();
  const fechaInicio = new Date();
  fechaInicio.setDate(fechaInicio.getDate() - 30);
  return {
    fechaInicio: fechaInicio.toISOString().split("T")[0],
    fechaFin: fechaFin.toISOString().split("T")[0],
  };
};

export function Dashboard() {
  const [fechas, setFechas] = useState(getFechasIniciales());

  const handleFechaChange = (e) => {
    setFechas({
      ...fechas,
      [e.target.name]: e.target.value,
    });
  };

  // -----------------------------------------------------------------
  // ----- Componente de Estilo (¡Esto arregla el problema visual!) ---
  // -----------------------------------------------------------------
  const Card = ({ children }) => (
    <div
      style={{
        border: "1px solid #e0e0e0", // Borde sutil
        borderRadius: "8px",           // Esquinas redondeadas
        padding: "16px",               // Espaciado interno
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)", // Sombra ligera
        backgroundColor: "#ffffff",      // Fondo blanco
        height: "350px",               // Altura fija para todos
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  );
  // -----------------------------------------------------------------

  return (
    <div style={{ padding: "24px", backgroundColor: "#f4f7f6" }}>
      {/* 1. Panel de Filtros */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          alignItems: "center",
          padding: "16px",
          backgroundColor: "white",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 600 }}>
          Panel de Estadísticas
        </h2>
        <div style={{ marginLeft: "auto", display: "flex", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "0.8rem", display: "block", marginBottom: "4px" }}>
              Desde:
            </label>
            <input
              type="date"
              name="fechaInicio"
              value={fechas.fechaInicio}
              onChange={handleFechaChange}
              style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
            />
          </div>
          <div>
            <label style={{ fontSize: "0.8rem", display: "block", marginBottom: "4px" }}>
              Hasta:
            </label>
            <input
              type="date"
              name="fechaFin"
              value={fechas.fechaFin}
              onChange={handleFechaChange}
              style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
            />
          </div>
        </div>
      </div>

      {/* 2. Cuadrícula de Gráficos */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        {/* Pasamos las fechas a cada gráfico */}
        <Card>
          <VentaChart fechas={fechas} />
        </Card>
        <Card>
          <ProductoChart fechas={fechas} />
        </Card>
        <Card>
          <ClienteChart fechas={fechas} />
        </Card>
        <Card>
          <CreditoChart fechas={fechas} />
        </Card>
      </div>

      <div style={{ marginTop: "24px" }}>
        <Card>
          <CotizacionChart fechas={fechas} />
        </Card>
      </div>
    </div>
  );
}
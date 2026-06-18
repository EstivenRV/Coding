import { useState } from "react";

const chats = [
  { id: 1, nombre: "Consulta historia clínica", mensajes: 15, fecha: "01/02/2025, 04:42 PM", iniciado: true },
  { id: 2, nombre: "Revisión de exámenes", mensajes: 5, fecha: "01/02/2025, 03:42 PM", iniciado: true },
  { id: 3, nombre: "Resumen de informe", mensajes: 0, fecha: "01/02/2025, 02:42 PM", iniciado: false },
  { id: 4, nombre: "Dudas sobre tratamiento", mensajes: 10, fecha: "01/02/2025, 01:42 PM", iniciado: true },
  { id: 5, nombre: "Análisis de documento", mensajes: 1, fecha: "01/02/2025, 12:42 PM", iniciado: true },
  { id: 6, nombre: "Consulta de protocolo", mensajes: 8, fecha: "01/02/2025, 11:42 AM", iniciado: true },
];

const tabs = ["File Ingestion", "Chats", "User Histories"];

export default function PantallaChatIA() {
  const [tabActiva, setTabActiva] = useState("Chats");

  return (
    <div style={styles.phone}>
      {/* Tabs */}
      <div style={styles.tabBar}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setTabActiva(tab)}
            style={{ ...styles.tab, ...(tabActiva === tab ? styles.tabActiva : {}) }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Barra de acción */}
      <div style={styles.accionRow}>
        <span style={styles.accionTexto}>Conversaciones con IA de este proyecto</span>
        <button style={styles.btnNuevo}>+ Nuevo Chat</button>
      </div>
      <div style={styles.totalTexto}>Total: 12 · Con mensajes: 7 · Sin mensajes: 5</div>

      {/* Grid de chats */}
      <div style={styles.chatsGrid}>
        {chats.map((chat) => (
          <div key={chat.id} style={styles.chatCard}>
            <span style={styles.dotAzul} />
            <div style={styles.chatNombre}>{chat.nombre}</div>
            <div style={styles.chatMeta}>Mensajes {chat.mensajes}</div>
            <div style={styles.chatFecha}>{chat.fecha}</div>
            {chat.iniciado ? (
              <button style={styles.btnContinuar}>Continuar Chat →</button>
            ) : (
              <button style={styles.btnIniciar}>▶ Iniciar Chat</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  phone: {
    backgroundColor: "#ffffff",
    overflow: "hidden",
    width: "100%",
    // height auto — se adapta al contenedor
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  tabBar: {
    display: "flex",
    borderBottom: "1px solid #eee",
    flexShrink: 0,
  },
  tab: {
    flex: 1,
    padding: "10px 2px",
    fontSize: 11,
    textAlign: "center",
    color: "#888",
    background: "none",
    border: "none",
    borderBottom: "2px solid transparent",
    cursor: "pointer",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  tabActiva: {
    color: "#111",
    fontWeight: 600,
    borderBottom: "2px solid #111",
  },
  accionRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 10px 3px",
    gap: 6,
    flexShrink: 0,
  },
  accionTexto: {
    fontSize: 11,
    color: "#555",
    lineHeight: 1.3,
  },
  btnNuevo: {
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: 7,
    padding: "6px 10px",
    fontSize: 11,
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  totalTexto: {
    fontSize: 10,
    color: "#888",
    padding: "0 10px 6px",
    flexShrink: 0,
  },
  chatsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 1,
    backgroundColor: "#eee",
    flex: 1,
    overflow: "hidden",
  },
  chatCard: {
    backgroundColor: "#fff",
    padding: 8,
    overflow: "hidden",
  },
  dotAzul: {
    display: "inline-block",
    width: 7,
    height: 7,
    borderRadius: "50%",
    backgroundColor: "#4A90D9",
    marginRight: 3,
  },
  chatNombre: {
    fontSize: 10,
    fontWeight: 600,
    color: "#111",
    lineHeight: 1.3,
    marginTop: 2,
  },
  chatMeta: {
    fontSize: 9,
    color: "#999",
    marginTop: 3,
  },
  chatFecha: {
    fontSize: 8,
    color: "#bbb",
    marginTop: 2,
  },
  btnContinuar: {
    border: "1px solid #ddd",
    background: "#fff",
    borderRadius: 5,
    padding: "4px 4px",
    fontSize: 9,
    color: "#444",
    cursor: "pointer",
    marginTop: 5,
    width: "100%",
  },
  btnIniciar: {
    border: "1px solid #ddd",
    background: "#fff",
    borderRadius: 5,
    padding: "4px 4px",
    fontSize: 9,
    color: "#4A90D9",
    cursor: "pointer",
    marginTop: 5,
    width: "100%",
  },
};

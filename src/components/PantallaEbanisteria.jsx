export default function PantallaEbanisteria() {
  return (
    <div style={styles.phone}>
      {/* Encabezado azul oscuro con saldo integrado */}
      <div style={styles.header}>
        <div style={styles.tituloRow}>
          <span style={styles.titulo}>Cuenta Ebanistería</span>
          <span style={styles.dotVerde} />
        </div>
        <div style={styles.subtitulo}>Semestre 2026-2</div>
        <div style={styles.saldoBloque}>
          <div style={styles.saldoLabel}>SALDO ACTUAL</div>
          <div style={styles.saldoMonto}>$983.300</div>
          <div style={styles.saldoSub}>Este mes: 0 ingresos · 1 gasto</div>
        </div>
      </div>

      {/* Botones principales */}
      <div style={styles.btnRow}>
        <button style={styles.btnVerde}>+ Ingreso</button>
        <button style={styles.btnRojo}>+ Gasto</button>
      </div>

      {/* Botones secundarios en grilla 2x2 */}
      <div style={styles.btnGrid}>
        <button style={styles.btnBlanco}>Ver transacciones</button>
        <button style={styles.btnBlanco}>Resumen</button>
        <button style={styles.btnBlanco}>Exportar Excel</button>
        <button style={styles.btnBlanco}>Configuración</button>
      </div>
    </div>
  );
}

const styles = {
  phone: {
    backgroundColor: "#f5f5f5",
    borderRadius: 0,
    overflow: "hidden",
    width: "100%",
    // height auto — se adapta al contenedor
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#1F4E79",
    padding: "16px 14px 16px",
    flexShrink: 0,
  },
  tituloRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titulo: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: 700,
  },
  dotVerde: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    backgroundColor: "#2ECC71",
    display: "inline-block",
    flexShrink: 0,
  },
  subtitulo: {
    color: "#a8c4d8",
    fontSize: 12,
    marginTop: 3,
  },
  saldoBloque: {
    marginTop: 12,
  },
  saldoLabel: {
    fontSize: 10,
    color: "#a8c4d8",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 3,
  },
  saldoMonto: {
    fontSize: 28,
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.1,
  },
  saldoSub: {
    fontSize: 11,
    color: "#a8c4d8",
    marginTop: 4,
  },
  btnRow: {
    display: "flex",
    gap: 8,
    padding: "12px 12px 8px",
    flexShrink: 0,
  },
  btnVerde: {
    flex: 1,
    backgroundColor: "#1FA34A",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 4px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  btnRojo: {
    flex: 1,
    backgroundColor: "#D62F2F",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 4px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  btnGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 6,
    padding: "0 12px 12px",
    flexShrink: 0,
  },
  btnBlanco: {
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    padding: "10px 6px",
    fontSize: 11,
    color: "#222",
    cursor: "pointer",
    textAlign: "center",
  },
};

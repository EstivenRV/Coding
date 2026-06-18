export default function PantallaApartamentos() {
  return (
    <div style={styles.phone}>
      {/* Encabezado */}
      <div style={styles.header}>
        <div style={styles.tituloRow}>
          <span style={styles.titulo}>Cuenta Apartamentos</span>
          <span style={styles.dotVerde} />
        </div>
        <div style={styles.subtitulo}>2026-2</div>
      </div>

      {/* Tarjeta saldo */}
      <div style={styles.saldoCard}>
        <div style={styles.saldoLabel}>SALDO ACTUAL</div>
        <div style={styles.saldoMonto}>$1.156.000</div>
        <div style={styles.saldoSub}>Este mes: 1 arriendo · 1 gasto</div>
      </div>

      {/* Botones principales */}
      <div style={styles.btnRow}>
        <button style={styles.btnVerde}>+ Arriendo</button>
        <button style={styles.btnRojo}>+ Gasto</button>
      </div>

      {/* Botones secundarios */}
      <div style={styles.btnSecundarios}>
        <button style={styles.btnBlanco}>📅 Ver transacciones</button>
        <button style={styles.btnBlanco}>📊 Resumen</button>
        <button style={styles.btnBlanco}>📄 Exportar Excel</button>
        <button style={styles.btnBlanco}>⚙️ Configuración</button>
      </div>
    </div>
  );
}

const styles = {
  phone: {
    backgroundColor: "#f5f5f5",
    overflow: "hidden",
    width: "100%",
    // height auto — se adapta al contenedor
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #eee",
    padding: "14px 14px 10px",
    textAlign: "center",
    flexShrink: 0,
  },
  tituloRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  titulo: {
    fontSize: 15,
    fontWeight: 700,
    color: "#111",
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
    color: "#888",
    fontSize: 12,
    marginTop: 3,
  },
  saldoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: "14px 12px",
    margin: "10px 12px",
    textAlign: "center",
    flexShrink: 0,
  },
  saldoLabel: {
    fontSize: 10,
    color: "#888",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 3,
  },
  saldoMonto: {
    fontSize: 26,
    fontWeight: 700,
    color: "#111",
    lineHeight: 1.1,
  },
  saldoSub: {
    fontSize: 11,
    color: "#888",
    marginTop: 4,
  },
  btnRow: {
    display: "flex",
    gap: 8,
    padding: "0 12px 8px",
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
  btnSecundarios: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    padding: "0 12px 12px",
    flexShrink: 0,
  },
  btnBlanco: {
    width: "100%",
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 12,
    color: "#222",
    cursor: "pointer",
    textAlign: "left",
  },
};

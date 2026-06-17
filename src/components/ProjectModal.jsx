import { Modal } from './shared/Modal';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <Modal isOpen={!!project} onClose={onClose}>
      <div className="project-modal-content">
        <div className="modal-project-preview">
          {project.preview === 'ai-chat' && <AIChat />}
          {project.preview === 'apartments' && <ApartmentApp />}
          {project.preview === 'carpentry' && <CarpentryApp />}
        </div>
        <div className="modal-project-info">
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <a href="#contacto" className="modal-cta">Empecemos con un proyecto similar →</a>
        </div>
      </div>
    </Modal>
  );
}

function AIChat() {
  return (
    <div style={{ padding: '30px', fontSize: '13px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '15px', backgroundColor: '#ececf2', borderRadius: '11px', padding: '4px' }}>
        <span style={{ flex: 1, textAlign: 'center', padding: '9px 0', fontSize: '13px', fontWeight: 500, color: '#6b7280' }}>File Ingestion</span>
        <span style={{ flex: 1, textAlign: 'center', padding: '9px 0', fontSize: '13px', fontWeight: 600, backgroundColor: '#fff', borderRadius: '8px', color: '#111' }}>Chats</span>
        <span style={{ flex: 1, textAlign: 'center', padding: '9px 0', fontSize: '13px', fontWeight: 500, color: '#6b7280' }}>User Histories</span>
      </div>
      <div style={{ fontSize: '13.5px', color: '#4b5563', marginBottom: '15px' }}>Conversaciones con IA de este proyecto</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        <div style={{ backgroundColor: '#fff', border: '1px solid #eaecef', borderRadius: '11px', padding: '12px' }}>
          <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: '8px' }}>Consulta historia clínica</div>
          <div style={{ fontSize: '12px', color: '#4b5563' }}>Mensajes: 15</div>
        </div>
        <div style={{ backgroundColor: '#fff', border: '1px solid #eaecef', borderRadius: '11px', padding: '12px' }}>
          <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: '8px' }}>Revisión de exámenes</div>
          <div style={{ fontSize: '12px', color: '#4b5563' }}>Mensajes: 5</div>
        </div>
      </div>
    </div>
  );
}

function ApartmentApp() {
  return (
    <div style={{ padding: '20px', fontSize: '12px' }}>
      <div style={{ backgroundColor: '#fff', borderRadius: '11px', boxShadow: 'rgba(20, 20, 20, 0.25) 0px 4px 14px -8px', padding: '20px', textAlign: 'center' }}>
        <div style={{ color: '#9ca3af', fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em' }}>SALDO ACTUAL</div>
        <div style={{ color: '#111', fontSize: '36px', fontWeight: 700, marginTop: '8px' }}>$1.156.000</div>
        <div style={{ color: '#9ca3af', fontSize: '11px', marginTop: '10px' }}>Este mes: 1 arriendo · 1 gasto</div>
      </div>
    </div>
  );
}

function CarpentryApp() {
  return (
    <div style={{ padding: '20px', fontSize: '12px' }}>
      <div style={{ backgroundColor: '#1f4e79', color: '#fff', borderRadius: '11px', padding: '16px' }}>
        <div style={{ fontWeight: 700, fontSize: '15px' }}>Cuenta Ebanistería</div>
        <div style={{ color: '#b7c3da', fontSize: '11px', marginTop: '4px' }}>Semestre 2026-2</div>
        <div style={{ color: '#9fb3cc', fontSize: '10px', fontWeight: 600, marginTop: '12px' }}>SALDO ACTUAL</div>
        <div style={{ color: '#fff', fontSize: '32px', fontWeight: 700, marginTop: '4px' }}>$983.300</div>
        <div style={{ color: '#9fb3cc', fontSize: '10px', marginTop: '8px' }}>Este mes: 0 ingresos · 1 gasto</div>
      </div>
    </div>
  );
}
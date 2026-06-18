import { Modal } from './shared/Modal';
import './ProjectModal.css';
import PantallaEbanisteria from './PantallaEbanisteria';
import PantallaApartamentos from './PantallaApartamentos';
import PantallaChatIA from './PantallaChatIA';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <Modal isOpen={!!project} onClose={onClose}>
      <div className="project-modal-content">
        <div className="modal-project-preview">
          {project.preview === 'ai-chat'    && <PantallaChatIA />}
          {project.preview === 'apartments' && <PantallaApartamentos />}
          {project.preview === 'carpentry'  && <PantallaEbanisteria />}
        </div>
        <div className="modal-project-info">
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <a href="#contacto" className="modal-cta" onClick={onClose}>Empecemos con un proyecto similar →</a>
        </div>
      </div>
    </Modal>
  );
}

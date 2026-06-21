import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="32" height="32" viewBox="0 0 64 64" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="32" y1="6" x2="32" y2="13"></line>
                <circle cx="32" cy="4.5" r="2"></circle>
                <rect x="13" y="13" width="38" height="38" rx="13"></rect>
                <circle cx="24" cy="30" r="5.5"></circle>
                <circle cx="40" cy="30" r="5.5"></circle>
                <line x1="29.5" y1="30" x2="34.5" y2="30"></line>
                <path d="M25 40.5q7 5 14 0"></path>
              </svg>
              <span>Coding JYE</span>
            </div>
            <p>Soluciones tecnológicas para tu negocio.</p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Contacto</h4>
              <ul>
                <li><a href="https://wa.me/573145154834" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li><a href="mailto:codingjye@gmail.com">codingjye@gmail.com</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Navegación</h4>
              <ul>
                <li><a href="#servicios">Servicios</a></li>
                <li><a href="#proceso">Cómo trabajamos</a></li>
                <li><a href="#casos">Casos</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Coding JYE.
        </div>
      </div>
    </footer>
  );
}
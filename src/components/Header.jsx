import { Button } from './shared/Button';
import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="nav-inner">
        <a href="#top" className="logo">
          <svg width="36" height="36" viewBox="0 0 64 64" fill="none" stroke="var(--accent, #185FA5)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="6" x2="32" y2="13"></line>
            <circle cx="32" cy="4.5" r="2"></circle>
            <rect x="13" y="13" width="38" height="38" rx="13"></rect>
            <circle cx="24" cy="30" r="5.5"></circle>
            <circle cx="40" cy="30" r="5.5"></circle>
            <line x1="29.5" y1="30" x2="34.5" y2="30"></line>
            <path d="M25 40.5q7 5 14 0"></path>
          </svg>
          <span>Coding JYE</span>
        </a>
        <nav className="nav">
          <a href="#servicios" className="nav-link">Servicios</a>
          <a href="#proceso" className="nav-link">Cómo trabajamos</a>
          <a href="#casos" className="nav-link">Casos</a>
          <Button href="#contacto" variant="primary">Hablemos</Button>
        </nav>
      </div>
    </header>
  );
}
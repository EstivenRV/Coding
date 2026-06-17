import { useRef } from 'react';
import { useCanvasRain } from '../hooks/useCanvasRain';
import { Button } from './shared/Button';
import './Hero.css';

export function Hero() {
  const canvasRef = useRef(null);
  useCanvasRain(canvasRef);

  return (
    <section id="top" className="hero">
      <canvas ref={canvasRef} className="hero-canvas"></canvas>
      <div className="hero-content">
        <span className="hero-badge">
          <span className="badge-dot"></span>
          Para negocios que quieren crecer sin complicarse
        </span>
        <h1 className="hero-h1">Tu negocio merece estar en internet, bien hecho y sin enredos</h1>
        <p className="hero-sub">Hacemos la página web, la app o la automatización que tu negocio necesita. Hablamos claro, sin tecnicismos.</p>
        <div className="hero-cta">
          <Button href="#contacto" variant="primary">Cuéntanos tu idea</Button>
          <Button href="#casos" variant="secondary">Ver nuestro trabajo</Button>
        </div>
      </div>
    </section>
  );
}
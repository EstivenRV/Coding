import { process as processData } from '../data/process';
import './Process.css';

export function Process() {
  return (
    <section id="proceso" className="process">
      <div className="process-container">
        <div className="process-header">
          <h2>Cómo trabajamos contigo</h2>
        </div>
        <div className="process-grid">
          {processData.map(step => (
            <div key={step.number} className="process-step">
              <span className="step-number">{step.number}</span>
              <div className="step-line"></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
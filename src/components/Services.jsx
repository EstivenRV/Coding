import { services } from '../data/services';
import { Card } from './shared/Card';
import './Services.css';

const iconMap = {
  globe: (
    <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M3 12h18"></path>
      <path d="M12 3c2.6 2.8 2.6 15.2 0 18"></path>
      <path d="M12 3c-2.6 2.8-2.6 15.2 0 18"></path>
    </svg>
  ),
  smartphone: (
    <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="2.5" width="10" height="19" rx="2.6"></rect>
      <line x1="10.5" y1="18.5" x2="13.5" y2="18.5"></line>
    </svg>
  ),
  zap: (
    <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="16" height="12" rx="3"></rect>
      <circle cx="9.5" cy="14" r="1.4" fill="currentColor" stroke="none"></circle>
      <circle cx="14.5" cy="14" r="1.4" fill="currentColor" stroke="none"></circle>
      <line x1="12" y1="4.5" x2="12" y2="8"></line>
      <circle cx="12" cy="3.6" r="1.3"></circle>
    </svg>
  )
};

export function Services() {
  return (
    <section id="servicios" className="services">
      <div className="services-container">
        <div className="services-header">
          <h2>En qué te podemos ayudar</h2>
        </div>
        <div className="services-grid">
          {services.map(service => (
            <Card key={service.id}>
              <div className="service-icon">
                {iconMap[service.icon]}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
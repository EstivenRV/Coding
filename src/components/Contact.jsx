import { Button } from "./shared/Button";
import "./Contact.css";

export function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="contact-container">
        <h2>¿Tienes una idea o un problema que resolver? Escríbenos.</h2>
        <p className="contact-offer">
          ¿Es tu primer proyecto con nosotros? Obtén un 30% de descuento o una
          asesoría gratis.
        </p>
        <Button
          href="https://wa.me/573145154834"
          variant="primary"
          target="_blank"
          rel="noopener noreferrer"
          icon={<WhatsAppIcon />}
        >
          Empecemos hoy
        </Button>
        <p>Te respondemos por WhatsApp, normalmente el mismo día.</p>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.42 1.31-1.95 1.36-.5.05-1.13.07-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.01.89 2.16.07.14.12.31.02.51-.1.2-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.66-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.68-.17 1.36z"></path>
    </svg>
  );
}

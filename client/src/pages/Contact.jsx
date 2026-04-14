import "./Contact.css";

export function Contact() {
  return (
    <div className="contact page-pad">
      <h1 className="contact__title">Contact</h1>
      <p className="contact__lead">Catering, feedback, or franchise — we read every message.</p>

      <ul className="contact__list">
        <li>
          <span className="contact__label">Phone</span>
          <a href="tel:+919876543210">+91 98765 43210</a>
        </li>
        <li>
          <span className="contact__label">Email</span>
          <a href="mailto:hello@streetarabiya.com">hello@streetarabiya.com</a>
        </li>
      </ul>

      <div className="contact__social">
        <span className="contact__label">Social</span>
        <div className="contact__links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

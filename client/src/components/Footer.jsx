import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Street Arabiya</span>
          <p className="footer__tag">Authentic Arabic taste with an Indian twist.</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} Street Arabiya</p>
      </div>
    </footer>
  );
}

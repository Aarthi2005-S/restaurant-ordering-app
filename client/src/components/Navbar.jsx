import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export function Navbar() {
  const { itemCount, openCart } = useCart();

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand">
          <span className="nav__mark">SA</span>
          <span className="nav__name">Street Arabiya</span>
        </Link>

        <nav className="nav__links" aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => "nav__link" + (isActive ? " nav__link--active" : "")}>
            Home
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => "nav__link" + (isActive ? " nav__link--active" : "")}>
            Menu
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => "nav__link" + (isActive ? " nav__link--active" : "")}>
            Admin
          </NavLink>
        </nav>

        <button type="button" className="nav__cart" onClick={openCart}>
          <span className="nav__cart-icon" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6h15l-1.5 9h-12L6 6zm0 0L5 3H2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
          </span>
          <span>Cart</span>
          {itemCount > 0 && (
            <span className="nav__cart-count" key={itemCount}>
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

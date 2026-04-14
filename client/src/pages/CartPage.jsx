import { Link } from "react-router-dom";

export function CartPage() {
  return (
    <div className="page-pad-wide">
      <h1>Cart moved</h1>
      <p>Use the cart button on top-right. It opens as a slide panel now.</p>
      <Link to="/menu" className="success-link">
        Go to menu
      </Link>
    </div>
  );
}

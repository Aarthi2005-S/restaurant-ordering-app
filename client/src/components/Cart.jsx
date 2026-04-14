import { useCart } from "../context/CartContext.jsx";
import { formatRupee } from "../utils/format.js";
import "./Cart.css";

// Line items + qty controls. Used on the cart / checkout page.
export function Cart() {
  const { lines, increment, decrement, orderPayload } = useCart();
  const rows = Object.values(lines);

  if (!rows.length) {
    return <p className="cart__empty">Your cart is empty. Add something from the menu.</p>;
  }

  return (
    <div className="cart">
      <ul className="cart__list">
        {rows.map((line) => (
          <li key={line.id} className="cart__line">
            <div>
              <p className="cart__name">{line.name}</p>
              <p className="cart__each">{formatRupee(line.price)} each</p>
            </div>
            <div className="cart__controls">
              <button type="button" onClick={() => decrement(line.id)} aria-label="Remove one">
                −
              </button>
              <span>{line.qty}</span>
              <button type="button" onClick={() => increment(line.id)} aria-label="Add one">
                +
              </button>
            </div>
            <p className="cart__line-total">{formatRupee(line.price * line.qty)}</p>
          </li>
        ))}
      </ul>
      <div className="cart__total-box">
        <span>Total</span>
        <strong>{formatRupee(orderPayload.total)}</strong>
      </div>
    </div>
  );
}

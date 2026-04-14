import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

export function SuccessPage() {
  const [params] = useSearchParams();
  const orderId = params.get("id") || "N/A";

  return (
    <div className="success-page page-pad-wide">
      <motion.div
        className="success-box"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          className="success-check"
          initial={{ scale: 0.3, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          ✓
        </motion.div>
        <h1>Order Placed</h1>
        <p>Your order is in the kitchen queue now.</p>
        <p className="success-id">Order ID: {orderId}</p>
        <Link to="/menu" className="success-link">
          Back to menu
        </Link>
      </motion.div>
    </div>
  );
}

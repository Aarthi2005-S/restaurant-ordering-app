import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "./Navbar.jsx";
import { Footer } from "./Footer.jsx";
import { CartDrawer } from "./CartDrawer.jsx";

export function Layout() {
  const location = useLocation();

  return (
    <div className="layout">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          className="layout__main"
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <CartDrawer />
      <Footer />
    </div>
  );
}

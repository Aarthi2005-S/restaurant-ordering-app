import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { TableQrCapture } from "./components/TableQrCapture.jsx";
import { Layout } from "./components/Layout.jsx";
import { Home } from "./pages/Home.jsx";
import { Menu } from "./pages/Menu.jsx";
import { CartPage } from "./pages/CartPage.jsx";
import { SuccessPage } from "./pages/SuccessPage.jsx";
import { AdminPage } from "./pages/AdminPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <TableQrCapture />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

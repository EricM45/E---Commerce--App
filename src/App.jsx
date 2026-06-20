import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CarDetail from "./pages/CarDetail";
import CartPage from "./pages/CartPage";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <CartProvider>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />

        <main className="flex-grow-1">
          {/* --- React Router — declarative route definitions --- */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/car/:id" element={<CarDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contact" element={<Contact />} />
            {/* --- Catch-all 404 --- */}
            <Route
              path="*"
              element={
                <div className="text-center py-5">
                  <h2 className="display-4 fw-bold">404</h2>
                  <p className="text-muted">Page not found.</p>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import OrderPizza from "./pages/OrderPizza";
import BuildYourPizza from "./pages/BuildYourPizza";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";

function App() {
  return (
    <CartProvider>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order-pizza" element={<OrderPizza />} />
          <Route path="/build-your-pizza" element={<BuildYourPizza />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;

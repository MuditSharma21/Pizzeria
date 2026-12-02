import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartItems, cartIngredients } = useCart();

  const itemCount =
    cartItems.reduce((total, item) => total + item.quantity, 0) +
    cartIngredients.length;

  return (
    <nav
      className="navbar navbar-expand navbar-dark sticky-top"
      style={{ backgroundColor: "#000" }}
    >
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <h1 className="fst-italic fw-light">Pizzeria</h1>
          <img
            src="/images/pizzeria-logo.png"
            alt=""
            style={{ height: "40px", width: "auto" }}
          />
        </Link>

        <div className="navbar-nav">
          <NavLink to="/order-pizza" className="nav-link">
            Order Pizza
          </NavLink>

          <NavLink to="/build-your-pizza" className="nav-link">
            Build Your Pizza
          </NavLink>
        </div>

        <NavLink to="/cart" className="nav-link ms-auto">
          {({ isActive }) => (
            <span
              className={`btn btn-warning d-inline-flex align-items-center gap-2 ${isActive ? "fw-bold text-decoration-underline" : ""}`}
            >
              Shopping Cart
              {itemCount > 0 && (
                <span className="badge text-bg-dark mt-1">{itemCount}</span>
              )}
              <i className="bi bi-cart"></i>
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

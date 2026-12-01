import { Link, NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-light bg-light">
        <div className="container">
            <Link to={"/"} className="navbar-brand">
            Pizzeria</Link>

            <div className="navbar-nav">
                <NavLink to={"/order-pizza"} className="nav-link">
                Order Pizza</NavLink>

                <NavLink to={"/build-your-pizza"} className="nav-link">
                Build Your Pizza</NavLink>
                
                <NavLink to={"/cart"} className="nav-link">
                Cart</NavLink>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
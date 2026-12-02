
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {

  const { cartCount } = useCart();

  return (
    <header className="navbar">

      <NavLink to="/" className="brand">
        ShopNest
      </NavLink>

      <nav>

        <NavLink to="/">Home</NavLink>

        <NavLink to="/products">Products</NavLink>

        <NavLink to="/cart">
          Cart ({cartCount})
        </NavLink>

        <NavLink to="/contact">Contact</NavLink>

      </nav>

    </header>
  );
}

export default Navbar;

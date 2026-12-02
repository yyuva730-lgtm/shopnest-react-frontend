
import { Link } from "react-router-dom";

import CartItem from "../components/CartItem";

import { useCart } from "../context/CartContext";

function Cart() {

  const { cartItems, cartCount } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;

  const total = subtotal + tax;

  if (cartItems.length === 0) {

    return (

      <section className="empty-cart center">

        <h1>Your Cart is Empty</h1>

        <p>Add some products to your cart.</p>

        <Link
          className="button button-link"
          to="/products"
        >
          Shop Now
        </Link>

      </section>

    );

  }

  return (

    <section>

      <h1>Shopping Cart ({cartCount})</h1>

      <div className="cart-layout">

        <div>

          {cartItems.map((item) => (

            <CartItem
              key={item.id}
              item={item}
            />

          ))}

        </div>

        <aside className="summary">

          <h2>Order Summary</h2>

          <p>
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </p>

          <p>
            <span>Estimated Tax (5%)</span>
            <strong>₹{tax.toFixed(2)}</strong>
          </p>

          <hr />

          <p className="total">
            <span>Total</span>
            <strong>₹{total.toFixed(2)}</strong>
          </p>

        </aside>

      </div>

    </section>

  );

}

export default Cart;

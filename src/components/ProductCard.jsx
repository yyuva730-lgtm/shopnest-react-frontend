
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (

    <div className="product-card">

      <Link
        to={`/products/${product.id}`}
        className="product-link"
      >

        <img
          src={product.image}
          alt={product.title}
        />

        <div className="card-content">

          <span className="category">
            {product.category}
          </span>

          <h3>{product.title}</h3>

          <p className="price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="rating">
            ⭐ {product.rating}
          </p>

        </div>

      </Link>

      <button
        className="button"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

    </div>

  );
}

export default ProductCard;

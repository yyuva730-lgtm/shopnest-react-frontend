
import { useEffect, useState } from "react";
import axios from "axios";

import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetail() {

  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    axios.get("/products.json")

      .then((response) => {

        const found = response.data.find(
          (item) => item.id === Number(id)
        );

        if (found) {
          setProduct(found);
        } else {
          setError("Product not found.");
        }

      })

      .catch(() => {
        setError("Unable to load product.");
      })

      .finally(() => {
        setLoading(false);
      });

  }, [id]);

  if (loading) {
    return <h2 className="center">Loading Product...</h2>;
  }

  if (error) {
    return (
      <div className="center">
        <p className="error">{error}</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (

    <section className="detail-layout">

      <img
        src={product.image}
        alt={product.title}
      />

      <div>

        <p className="eyebrow">{product.category}</p>

        <h1>{product.title}</h1>

        <p>⭐ {product.rating}</p>

        <h2 className="price">
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <p>{product.description}</p>

        <button
          className="button"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <p>
          <Link to="/products">
            Back to Products
          </Link>
        </p>

      </div>

    </section>

  );
}

export default ProductDetail;

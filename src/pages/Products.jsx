
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";

function Products() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {

    axios.get("/products.json")

      .then((response) => {
        setProducts(response.data);
      })

      .catch(() => {
        setError("Unable to load products. Please try again.");
      })

      .finally(() => {
        setLoading(false);
      });

  }, []);

  const categories = useMemo(() => {

    return [
      "All",
      ...new Set(products.map((product) => product.category))
    ];

  }, [products]);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  if (loading) {
    return <h2 className="center">Loading Products...</h2>;
  }

  if (error) {
    return <p className="error center">{error}</p>;
  }

  return (

    <section>

      <div className="section-heading">

        <div>
          <p className="eyebrow">OUR COLLECTION</p>
          <h1>All Products</h1>
        </div>

        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

      </div>

      <ProductGrid products={filteredProducts} />

    </section>

  );
}

export default Products;

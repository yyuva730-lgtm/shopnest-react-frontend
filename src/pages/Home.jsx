
import { Link } from "react-router-dom";

function Home() {

  return (

    <section className="hero">

      <div>

        <p className="eyebrow">
          WELCOME TO SHOPNEST
        </p>

        <h1>
          Discover Amazing Products at Best Prices
        </h1>

        <p>
          Shop your everyday essentials,
          electronics and fashion in one place.
        </p>

        <Link
          className="button button-link"
          to="/products"
        >
          Explore Products
        </Link>

      </div>

    </section>

  );
}

export default Home;

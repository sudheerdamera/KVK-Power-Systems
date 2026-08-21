import "./Products.css";

import transformer from "../../assets/images/products/transformer.jpg";
import htpanel from "../../assets/images/products/ht-panel.jpg";
import ltpanel from "../../assets/images/products/lt-panel.jpg";
import plc from "../../assets/images/products/plc.jpg";

const products = [
  {
    title: "Power Transformer",
    image: transformer,
    description: "High-quality distribution and power transformers.",
  },
  {
    title: "HT Panel",
    image: htpanel,
    description: "Reliable high-tension electrical control panels.",
  },
  {
    title: "LT Panel",
    image: ltpanel,
    description: "Low-tension electrical distribution panels.",
  },
  {
    title: "PLC Automation",
    image: plc,
    description: "Industrial PLC automation and control systems.",
  },
];

function Products() {
  return (
    <section className="products">
      <div className="products-container">

        <div className="section-title">
          <h2>Featured Products</h2>
          <p>
            Explore our range of high-quality electrical products designed for
            industrial and commercial applications.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />

              <div className="product-content">
                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <button className="product-btn">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;
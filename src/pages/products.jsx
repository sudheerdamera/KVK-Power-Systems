import "../components/Home/Products.css";

import htPanel from "../assets/images/products/ht-panel.jpg";
import ltPanel from "../assets/images/products/lt-panel.jpg";
import plc from "../assets/images/products/plc.jpg";
import transformer from "../assets/images/products/transformer.jpg";

function Products() {
  const products = [
    {
      image: htPanel,
      title: "HT Panels",
      description:
        "High-quality HT Panels designed for reliable power distribution and industrial applications.",
    },
    {
      image: ltPanel,
      title: "LT Panels",
      description:
        "Efficient LT Panels for safe and smooth electrical operations.",
    },
    {
      image: plc,
      title: "PLC Panels",
      description:
        "Advanced PLC control panels for industrial automation systems.",
    },
    {
      image: transformer,
      title: "Transformers",
      description:
        "Power transformers designed for maximum efficiency and performance.",
    },
  ];

  return (
    <section className="products-page">
      <div className="container">
        <h1>Our Products</h1>

        <div className="products-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.title} />

              <h3>{product.title}</h3>

              <p>{product.description}</p>

              <button>View Details</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
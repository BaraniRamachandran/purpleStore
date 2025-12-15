import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1
        style={{
          fontSize: "40px",
          fontWeight: "700",
          marginBottom: "30px",
          color: "#1f2937",
        }}
      >
        Products
      </h1>

      {/* Product Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
        {products.map((product) => (
          <Link
            to={`/product/${product.id}`}
            key={product.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                width: "300px",
                padding: "20px",
                border: "1px solid #e5e5e5",
                borderRadius: "12px",
                textAlign: "center",
                cursor: "pointer",
                transition: "0.2s",
                background: "white",
              }}
            >
              <img
                src={product.image_url}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />

              <h3 style={{ marginTop: "15px", fontSize: "20px" }}>
                {product.name}
              </h3>

              <p style={{ color: "#555", fontSize: "18px" }}>
                ${product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ProductList;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      {/* Page Title */}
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

      {/* Loading Skeleton */}
      {loading && (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              style={{
                width: "300px",
                padding: "20px",
                background: "#f3f3f3",
                borderRadius: "12px",
                height: "350px",
              }}
            />
          ))}
        </div>
      )}

      {/* Product Grid */}
      {!loading && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                width: "300px",
                padding: "20px",
                borderRadius: "12px",
                background: "white",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
            >
              {/* Product Image */}
              <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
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
              </Link>

              <h3
                style={{
                  marginTop: "15px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              >
                {product.name}
              </h3>

              <p style={{ color: "#6b7280", fontSize: "18px" }}>
                ${product.price}
              </p>

              {/* Add to Cart */}
              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "10px",
                  background: "linear-gradient(to right, #8A2BE2, #C084FC)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
                onClick={() => alert(`Added to cart: ${product.name}`)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;

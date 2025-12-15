import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}/`)   // <-- FIXED SLASH
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <h2 style={{ padding: "40px" }}>Loading...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        {product.name}
      </h1>

      <img
        src={product.image_url}
        alt={product.name}
        style={{
          width: "400px",
          height: "400px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      />

      <p style={{ fontSize: "18px", marginBottom: "10px" }}>
        {product.description}
      </p>

      <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>
        Price: ${product.price}
      </h2>

      <p style={{ fontSize: "18px" }}>
        Stock: {product.stock}
      </p>
    </div>
  );
}

export default ProductDetails;

import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "200px", height: "200px", objectFit: "cover" }}
        />
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;

import React from "react";

function ProductInfo({ product, onDelete }) {
  return (
    <div style={{border: "1px solid #ccc", margin: "10px", padding: "10px"}}>
      <h3>{product.name}</h3>
      <p>Price: {product.price} EGP</p>
      <button onClick={() => onDelete(product.id)}>Delete</button>
    </div>
  );
}

export default ProductInfo;

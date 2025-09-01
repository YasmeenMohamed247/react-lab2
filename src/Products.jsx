import React, { useState } from "react";
import ProductInfo from "./ProductInfo";

function Products() {
  // هنا حطينا المنتجات في state
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Headphones", price: 1200 },
  ]);

  // دالة الحذف
  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div>
      <h2>Products List</h2>
      {products.map((product) => (
        <ProductInfo
          key={product.id}
          product={product}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default Products;

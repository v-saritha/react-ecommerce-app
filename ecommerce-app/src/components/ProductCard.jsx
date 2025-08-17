import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: 10,
      margin: 10,
      width: 200,
      textAlign: "center",
      borderRadius: 8,
      backgroundColor:"smoke"
    }}>
      <img 
        src={product.img} 
        alt={product.name} 
        style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 5 }} 
      />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

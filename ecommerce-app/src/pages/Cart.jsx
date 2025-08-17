import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div>

      <h2>Your Cart</h2>
      {cart.length === 0 && <p>Cart is empty.</p>}
      {cart.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price}
          
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

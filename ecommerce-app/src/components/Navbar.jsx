import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ padding: 15, background: "black", color: "#fff" }}>
      <Link to="/auth" style={{ margin: 10, color: "#fff" }}>Login / Register</Link>
      {/* <Link to="/login" style={{ margin: 10, color: "#fff" }}>Login</Link> */}
      <Link to="/" style={{ margin: 10, color: "#fff" }}>Home</Link>
      <Link to="/cart" style={{ margin: 10, color: "#fff" }}>
        Cart ({cart.length})
      </Link>
      <Link to="/checkout" style={{ margin: 10, color: "#fff" }}>Checkout</Link>
    

    </nav>
  );
}

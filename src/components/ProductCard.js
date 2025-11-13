import React from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "#141414",
        borderRadius: 12,
        overflow: "hidden",
        textAlign: "center",
        padding: 16,
        color: "#fff",
      }}
    >
      {product.video ? (
        <video
          src={product.video}
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: 220,
            borderRadius: 10,
            objectFit: "cover",
          }}
        />
      ) : (
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: 220,
            borderRadius: 10,
            objectFit: "cover",
          }}
        />
      )}

      <h3 style={{ marginTop: 10 }}>{product.name}</h3>
      <p style={{ fontWeight: "600", color: "#00a6ff" }}>৳{product.price}</p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => addToCart(product)}
        style={{
          marginTop: 10,
          padding: "8px 12px",
          background: "#00a6ff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          color: "#fff",
          fontWeight: 600,
        }}
      >
        Add to Cart
      </motion.button>
    </motion.div>
  );
}

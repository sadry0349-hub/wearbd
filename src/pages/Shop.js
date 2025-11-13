import React from "react";
import ProductCard from "../components/ProductCard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const products = [
  {
    id: 1,
    name: "Men T-Shirt",
    price: 750,
    image: "/images/product1.jpg",
    video: "/videos/product1.mp4",
  },
  {
    id: 2,
    name: "Women Dress",
    price: 1450,
    image: "/images/product2.jpg",
    video: "/videos/product2.mp4",
  },
  {
    id: 3,
    name: "Kids Shoe",
    price: 1950,
    image: "/images/product3.jpg",
    video: "/videos/product3.mp4",
  },
  {
    id: 4,
    name: "Bag",
    price: 3200,
    image: "/images/product4.jpg",
    video: "/videos/product4.mp4",
  },
  {
    id: 5,
    name: "Watch",
    price: 2700,
    image: "/images/product5.jpg",
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 1100,
    image: "/images/product6.jpg",
  },
];

export default function Shop() {
  return (
    <div style={{ background: "#0e0e0e", minHeight: "100vh", padding: "2rem" }}>
      <h2
        style={{
          color: "#fff",
          textAlign: "center",
          marginBottom: "2rem",
          fontSize: "1.8rem",
        }}
      >
        🛍️ Shop Our Best Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <ToastContainer />
    </div>
  );
}

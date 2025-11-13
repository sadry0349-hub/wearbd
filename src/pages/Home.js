// src/pages/Home.js
import React, { useState } from "react";
import "./Home.css";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

function Home() {
  const [loading, setLoading] = useState(false);

  const handleGoogleAuth = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google user:", result.user);
      alert(`Welcome ${result.user.displayName}`);
      window.location.href = "/profile"; // redirect after login/signup
    } catch (error) {
      console.error(error);
      alert("Google login/sign up failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <video
          className="hero-video"
          src="/videos/men-fashion.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-text">
          <h1>Welcome to <span className="brand">WearBD</span></h1>
        </div>

        {/* Login/Signup Buttons at Side */}
        <div className="side-buttons">
          <button onClick={handleGoogleAuth} disabled={loading}>
            {loading ? "Loading..." : "Login"}
          </button>
          <button onClick={handleGoogleAuth} disabled={loading}>
            {loading ? "Loading..." : "Sign Up"}
          </button>
        </div>
      </section>

      {/* Promo Section */}
      <section className="promo-section">
        <div className="promo-banner">
          <h2>🔥 Check out our latest deals!</h2>
          <p>Exclusive promotions only on WearBD.</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="feature-card">
          <h3>🚚 Free Shipping</h3>
          <p>Get free shipping on orders over ৳2000</p>
        </div>
        <div className="feature-card">
          <h3>📞 24/7 Support</h3>
          <p>We are always here to help you.</p>
        </div>
        <div className="feature-card">
          <h3>🔒 Secure Payment</h3>
          <p>100% secure payment guaranteed.</p>
        </div>
      </section>

      {/* Accessories Section */}
      <section className="accessories-section">
        <div className="accessory-card" onClick={() => alert("Sunglasses clicked!")}>
          <img src="/images/product6.jpg" alt="Sunglasses" />
          <h4>Sunglasses</h4>
        </div>
        <div className="accessory-card" onClick={() => alert("Bag clicked!")}>
          <img src="/images/product4.jpg" alt="Bag" />
          <h4>Bag</h4>
        </div>
        <div className="accessory-card" onClick={() => alert("Watch clicked!")}>
          <img src="/images/product5.jpg" alt="Watch" />
          <h4>Watch</h4>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
        <p>© 2025 WearBD. Designed & Developed by Shartaz.</p>
      </footer>
    </div>
  );
}

export default Home;

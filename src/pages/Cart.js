// src/pages/Cart.js
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from 'react-modal';
import { useCart } from '../context/CartContext'; // ✅ correct
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';


Modal.setAppElement('#root');

const badges = ['🔥 Hot', '💎 Limited', '🆕 New', '🎁 Special'];

function Cart() {
  // ✅ FIXED — using useCart() instead of useContext(CartContext)
  const { cartItems = [], removeFromCart, addToCart } = useCart();
  const [paymentModal, setPaymentModal] = useState(false);

  // Quantity management
  const [quantities, setQuantities] = useState(
    cartItems.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );

  const handleQuantity = (id, delta) => {
    setQuantities((prev) => {
      const newVal = Math.max(1, (prev[id] || 1) + delta);
      return { ...prev, [id]: newVal };
    });
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * (quantities[item.id] || 1),
    0
  );

  const handleRemove = (id) => {
    removeFromCart(id);
    setQuantities((prev) => {
      const newQ = { ...prev };
      delete newQ[id];
      return newQ;
    });
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <motion.div
        style={{
          textAlign: 'center',
          color: '#fff',
          background: 'linear-gradient(120deg, #0f1720, #1b1b1b)',
          minHeight: '100vh',
          padding: '100px 20px',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 150 }}
        >
          <FiShoppingCart size={80} />
        </motion.div>
        <motion.h1
          style={{ marginBottom: 10, marginTop: 20 }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          🛒 Your Cart is Empty
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Your selected products will appear here.
        </motion.p>
      </motion.div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0f1720',
        color: '#fff',
        padding: '40px 20px',
      }}
    >
      <motion.h1
        style={{ textAlign: 'center', marginBottom: 40, fontSize: 36 }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        🛍️ Your Cart
      </motion.h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <AnimatePresence>
          {cartItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, boxShadow: '0 10px 20px rgba(0,0,0,0.6)' }}
              style={{
                background: '#1b1b1b',
                padding: 16,
                borderRadius: 12,
                boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
              }}
            >
              {/* Badge */}
              {badges[index % badges.length] && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    background: '#ff3b3b',
                    padding: '4px 8px',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#fff',
                  }}
                >
                  {badges[index % badges.length]}
                </motion.div>
              )}

              {/* Media */}
              <motion.div
                style={{
                  height: 200,
                  overflow: 'hidden',
                  borderRadius: 12,
                  marginBottom: 12,
                }}
                whileHover={{ scale: 1.05 }}
              >
                {item.video ? (
                  <video
                    src={item.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                )}
              </motion.div>

              {/* Product Info */}
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    margin: '6px 0',
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {item.name}
                </h3>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>৳{item.price}</p>

                {/* Quantity selector */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}
                >
                  <button
                    onClick={() => handleQuantity(item.id, -1)}
                    style={buttonStyle}
                  >
                    <FiMinus />
                  </button>
                  <span>{quantities[item.id] || 1}</span>
                  <button
                    onClick={() => handleQuantity(item.id, 1)}
                    style={buttonStyle}
                  >
                    <FiPlus />
                  </button>
                </div>

                <motion.button
                  onClick={() => handleRemove(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...buttonStyle,
                    background: '#ef4444',
                    width: '100%',
                    marginTop: 4,
                  }}
                >
                  <FiTrash2 /> Remove
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Total Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{ marginTop: 40, textAlign: 'center' }}
      >
        <motion.h2
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 120 }}
          style={{ fontSize: 28, marginBottom: 16 }}
        >
          Total: ৳{total}
        </motion.h2>

        <motion.button
          onClick={() => setPaymentModal(true)}
          whileHover={{ scale: 1.05, boxShadow: '0 0 12px #00a6ff' }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: '12px 20px',
            borderRadius: 10,
            border: 'none',
            background: '#00a6ff',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Proceed to Payment
        </motion.button>
      </motion.div>

      {/* Payment Modal */}
      <Modal
        isOpen={paymentModal}
        onRequestClose={() => setPaymentModal(false)}
        contentLabel="Payment Options"
        style={{
          content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            transform: 'translate(-50%, -50%)',
            background: '#1b1b1b',
            color: '#fff',
            padding: '20px',
            borderRadius: 12,
            width: '92%',
            maxWidth: 420,
            textAlign: 'center',
          },
          overlay: {
            backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 9999,
          },
        }}
      >
        <h2 style={{ marginBottom: 12 }}>Payment Options</h2>
        <p style={{ marginBottom: 14 }}>
          Send <strong>৳{total}</strong> to bKash or Nagad:
        </p>

        <div
          style={{
            background: '#111827',
            padding: 12,
            borderRadius: 8,
            marginBottom: 14,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 700 }}>📱 01887736907</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>
            bKash & Nagad (send screenshot then press Done)
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => alert(`Send ৳${total} to 01887736907 via bKash.`)}
            style={buttonStyleBlue}
          >
            bKash
          </button>

          <button
            onClick={() => alert(`Send ৳${total} to 01887736907 via Nagad.`)}
            style={buttonStyleRed}
          >
            Nagad
          </button>
        </div>

        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => setPaymentModal(false)}
            style={buttonStyleGrey}
          >
            Done / Close
          </button>
        </div>
      </Modal>
    </div>
  );
}

// Common button styles
const buttonStyle = {
  padding: '8px 12px',
  borderRadius: 8,
  border: 'none',
  background: '#374151',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 700,
};

const buttonStyleBlue = {
  ...buttonStyle,
  background: '#00a6ff',
  padding: '10px 16px',
};

const buttonStyleRed = {
  ...buttonStyle,
  background: '#ff6b6b',
  padding: '10px 16px',
};

const buttonStyleGrey = {
  ...buttonStyle,
  background: '#6b7280',
  padding: '8px 12px',
};

export default Cart;

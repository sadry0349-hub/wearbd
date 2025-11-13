import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Cart', path: '/cart' },
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        background: 'linear-gradient(90deg, #0f1720, #111827, #1e293b)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
        padding: '12px 28px',
        position: 'sticky',
        top: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        style={{
          fontSize: 22,
          fontWeight: 800,
          background: 'linear-gradient(90deg, #00a6ff, #00eaff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: 1,
        }}
      >
        WearBD
      </motion.div>

      <div style={{ display: 'flex', gap: 30 }}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              textDecoration: 'none',
              color:
                location.pathname === item.path
                  ? '#00eaff'
                  : 'rgba(255,255,255,0.85)',
              fontWeight: 600,
              fontSize: 17,
              transition: '0.3s',
            }}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}

export default Navbar;

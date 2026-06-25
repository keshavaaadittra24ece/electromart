import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>
        <span style={styles.brandIcon}>⚡</span> EletroMart
      </Link>

      <div style={styles.right}>
        <Link to="/" style={styles.link}>Shop</Link>

        {userInfo ? (
          <>
            <Link to="/cart" style={styles.cartBtn}>
              🛒 Cart {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
            </Link>
            <Link to="/orders" style={styles.link}>My Orders</Link>
            {userInfo.isAdmin && (
              <Link to="/admin" style={styles.adminLink}>⚙ Admin</Link>
            )}
            <div style={styles.userMenu}>
              <button onClick={() => setMenuOpen(!menuOpen)} style={styles.userBtn}>
                {userInfo.name.split(' ')[0]} ▾
              </button>
              {menuOpen && (
                <div style={styles.dropdown}>
                  <button onClick={handleLogout} style={styles.dropItem}>Logout</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.signupBtn}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px', height: 64, background: '#2a1a0f',
    position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
  },
  brand: {
    color: '#00d4ff', fontSize: 22, fontWeight: 800,
    textDecoration: 'none', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 8
  },
  brandIcon: { fontSize: 24 },
  right: { display: 'flex', alignItems: 'center', gap: 20 },
  link: { color: '#f5f5f5', textDecoration: 'none', fontSize: 14, fontWeight: 500 },
  adminLink: {
    color: '#ffd700', textDecoration: 'none', fontSize: 14, fontWeight: 600,
    background: 'rgba(255,215,0,0.1)', padding: '4px 12px', borderRadius: 4
  },
  cartBtn: {
    color: '#fff', textDecoration: 'none', fontSize: 14, fontWeight: 500,
    position: 'relative', display: 'flex', alignItems: 'center', gap: 4
  },
  badge: {
    background: '#ffb84d', color: '#1a0f05', borderRadius: '50%',
    padding: '1px 6px', fontSize: 11, fontWeight: 700
  },
  signupBtn: {
    background: '#ffb84d', color: '#1a0f05', padding: '8px 18px',
    borderRadius: 6, textDecoration: 'none', fontSize: 14, fontWeight: 700
  },
  userMenu: { position: 'relative' },
  userBtn: {
    background: 'none', border: '1px solid #ff9500', color: '#f5f5f5',
    padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontSize: 14
  },
  dropdown: {
    position: 'absolute', right: 0, top: '110%', background: '#2a1a0f',
    border: '1px solid #ff9500', borderRadius: 8, minWidth: 120, zIndex: 200, boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
  },
  dropItem: {
    width: '100%', padding: '10px 16px', background: 'none', border: 'none',
    color: '#f5f5f5', cursor: 'pointer', textAlign: 'left', fontSize: 14
  }
};

export default Navbar;

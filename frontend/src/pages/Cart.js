import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div style={styles.empty}>
      <div style={styles.emptyIcon}>🛒</div>
      <h2 style={{ color: '#fff' }}>Your cart is empty</h2>
      <p style={{ color: '#888' }}>Add some products to get started</p>
      <button style={styles.shopBtn} onClick={() => navigate('/')}>Browse Shop</button>
    </div>
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Shopping Cart</h1>
      <div style={styles.layout}>
        <div style={styles.items}>
          {cart.map(item => (
            item.product && (
              <div key={item._id} style={styles.item}>
                <img
                  src={item.product.image} alt={item.product.name} style={styles.img}
                  onError={e => e.target.src = 'https://via.placeholder.com/80?text=?'}
                />
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemName}>{item.product.name}</h3>
                  <p style={styles.itemCat}>{item.product.category}</p>
                  <p style={styles.itemPrice}>₹{item.product.price.toLocaleString()}</p>
                </div>
                <div style={styles.itemActions}>
                  <div style={styles.qtyControl}>
                    <button style={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product._id, item.quantity - 1)}>−</button>
                    <span style={styles.qty}>{item.quantity}</span>
                    <button style={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product._id, item.quantity + 1)}>+</button>
                  </div>
                  <p style={styles.subtotal}>₹{(item.product.price * item.quantity).toLocaleString()}</p>
                  <button style={styles.removeBtn}
                    onClick={() => { removeFromCart(item.product._id); toast.info('Removed from cart'); }}>
                    🗑 Remove
                  </button>
                </div>
              </div>
            )
          ))}
        </div>

        <div style={styles.summary}>
          <h2 style={styles.summaryTitle}>Order Summary</h2>
          <div style={styles.summaryRow}>
            <span>Items ({cart.length})</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Delivery</span>
            <span style={{ color: '#4caf50' }}>FREE</span>
          </div>
          <hr style={styles.hr} />
          <div style={{ ...styles.summaryRow, fontWeight: 800, fontSize: 18, color: '#fff' }}>
            <span>Total</span>
            <span style={{ color: '#00d4ff' }}>₹{cartTotal.toLocaleString()}</span>
          </div>
          <button style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <button style={styles.continueBtn} onClick={() => navigate('/')}>
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '40px 32px' },
  title: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 28 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32, maxWidth: 1100, margin: '0 auto' },
  items: { display: 'flex', flexDirection: 'column', gap: 16 },
  item: {
    display: 'flex', gap: 20, background: '#2a1a0f', borderRadius: 12,
    padding: 20, border: '1px solid #ff9500', alignItems: 'center'
  },
  img: { width: 90, height: 90, objectFit: 'cover', borderRadius: 8 },
  itemInfo: { flex: 1 },
  itemName: { color: '#fff', fontSize: 15, fontWeight: 600, margin: '0 0 4px' },
  itemCat: { color: '#ccc', fontSize: 12, margin: '0 0 6px' },
  itemPrice: { color: '#ffb84d', fontSize: 16, fontWeight: 700, margin: 0 },
  itemActions: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 },
  qtyControl: { display: 'flex', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: '50%', border: '1px solid #ff9500',
    background: '#2a1a0f', color: '#ffb84d', fontSize: 16, cursor: 'pointer', fontWeight: 700
  },
  qty: { color: '#fff', fontSize: 16, fontWeight: 700, minWidth: 20, textAlign: 'center' },
  subtotal: { color: '#f5f5f5', fontSize: 14, fontWeight: 600, margin: 0 },
  removeBtn: {
    background: 'none', border: '1px solid #ffb84d', color: '#ffb84d',
    padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 13
  },
  summary: {
    background: '#2a1a0f', borderRadius: 12, padding: 28,
    border: '1px solid #ff9500', height: 'fit-content', position: 'sticky', top: 80
  },
  summaryTitle: { color: '#fff', fontSize: 18, fontWeight: 800, marginBottom: 20 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', color: '#f5f5f5', fontSize: 15, marginBottom: 14 },
  hr: { border: 'none', borderTop: '1px solid #666', margin: '16px 0' },
  checkoutBtn: {
    width: '100%', background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '14px', borderRadius: 8, fontSize: 15, fontWeight: 700,
    cursor: 'pointer', marginTop: 20, marginBottom: 10
  },
  continueBtn: {
    width: '100%', background: 'none', border: '1px solid #ff9500', color: '#ffb84d',
    padding: '12px', borderRadius: 8, fontSize: 14, cursor: 'pointer'
  },
  empty: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', background: '#1a0f05' },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  shopBtn: {
    marginTop: 20, background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '12px 32px', borderRadius: 8, fontSize: 16, fontWeight: 700, cursor: 'pointer'
  }
};

export default Cart;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', address: '', city: '', pincode: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOrder = async () => {
    const { fullName, address, city, pincode, phone } = form;
    if (!fullName || !address || !city || !pincode || !phone) {
      toast.error('Please fill all fields'); return;
    }
    setLoading(true);
    try {
      const items = cart.map(item => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.image,
        price: item.product.price,
        quantity: item.quantity
      }));
      const { data } = await api.post('/orders', { items, shippingAddress: form, totalPrice: cartTotal, paymentMethod });
      await clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/order/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Checkout</h1>
      <div style={styles.layout}>
        <div style={styles.formSection}>
          <h2 style={styles.sectionTitle}>Shipping Address</h2>
          {['fullName', 'address', 'city', 'pincode', 'phone'].map(field => (
            <div key={field} style={styles.fieldWrap}>
              <label style={styles.label}>{field === 'fullName' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={`Enter ${field}`}
                style={styles.input}
              />
            </div>
          ))}

          <h2 style={{ ...styles.sectionTitle, marginTop: 28 }}>Payment Method</h2>
          {['Cash on Delivery', 'UPI', 'Card'].map(method => (
            <label key={method} style={styles.radioLabel}>
              <input
                type="radio" name="payment" value={method}
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
              /> {method}
            </label>
          ))}
        </div>

        <div style={styles.summary}>
          <h2 style={styles.sectionTitle}>Order Items</h2>
          {cart.map(item => item.product && (
            <div key={item._id} style={styles.orderItem}>
              <img src={item.product.image} alt={item.product.name} style={styles.img}
                onError={e => e.target.src = 'https://via.placeholder.com/50'} />
              <div style={{ flex: 1 }}>
                <p style={styles.itemName}>{item.product.name}</p>
                <p style={styles.itemQty}>Qty: {item.quantity}</p>
              </div>
              <span style={styles.itemPrice}>₹{(item.product.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr style={styles.hr} />
          <div style={styles.total}>
            <span style={{ color: '#aaa' }}>Total Amount</span>
            <span style={{ color: '#00d4ff', fontWeight: 800, fontSize: 20 }}>₹{cartTotal.toLocaleString()}</span>
          </div>
          <div style={{ color: '#888', fontSize: 13, marginBottom: 16 }}>Payment: {paymentMethod}</div>
          <button style={styles.placeBtn} onClick={handleOrder} disabled={loading}>
            {loading ? 'Placing Order...' : '✓ Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '40px 32px' },
  title: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 28 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, maxWidth: 1000, margin: '0 auto' },
  formSection: { background: '#2a1a0f', borderRadius: 12, padding: 28, border: '1px solid #ff9500' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 20 },
  fieldWrap: { marginBottom: 16 },
  label: { color: '#ccc', fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6, textTransform: 'uppercase' },
  input: {
    width: '100%', padding: '11px 14px', background: '#2a1a0f', border: '1px solid #ff9500',
    borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box'
  },
  radioLabel: { display: 'block', color: '#f5f5f5', fontSize: 15, marginBottom: 10, cursor: 'pointer', gap: 8 },
  summary: { background: '#2a1a0f', borderRadius: 12, padding: 28, border: '1px solid #ff9500', height: 'fit-content', position: 'sticky', top: 80 },
  orderItem: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 },
  img: { width: 50, height: 50, objectFit: 'cover', borderRadius: 6 },
  itemName: { color: '#fff', fontSize: 13, fontWeight: 600, margin: 0 },
  itemQty: { color: '#ccc', fontSize: 12, margin: '3px 0 0' },
  itemPrice: { color: '#ffb84d', fontWeight: 700, fontSize: 14 },
  hr: { border: 'none', borderTop: '1px solid #666', margin: '16px 0' },
  total: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  placeBtn: {
    width: '100%', background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '14px', borderRadius: 8, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginTop: 8
  }
};

export default Checkout;

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const STATUS_COLORS = {
  Pending: '#f59e0b',
  Processing: '#3b82f6',
  Shipped: '#8b5cf6',
  Delivered: '#10b981',
  Cancelled: '#00d4ff'
};

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/orders/${id}`).then(r => setOrder(r.data)).catch(() => navigate('/orders'));
  }, [id]);

  if (!order) return <div style={{ color: '#fff', padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.successBanner}>
        <div style={styles.checkIcon}>✓</div>
        <h1 style={styles.successTitle}>Order Placed Successfully!</h1>
        <p style={styles.orderId}>Order ID: <strong>{order._id}</strong></p>
      </div>

      <div style={styles.grid}>
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Order Items</h2>
            {order.items.map((item, i) => (
              <div key={i} style={styles.item}>
                <img src={item.image} alt={item.name} style={styles.img}
                  onError={e => e.target.src = 'https://via.placeholder.com/60'} />
                <div style={{ flex: 1 }}>
                  <p style={styles.itemName}>{item.name}</p>
                  <p style={styles.itemMeta}>Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                </div>
                <span style={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <hr style={styles.hr} />
            <div style={styles.total}>
              <span style={{ color: '#aaa' }}>Total Paid</span>
              <span style={{ color: '#00d4ff', fontWeight: 800, fontSize: 20 }}>₹{order.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Shipping Details</h2>
            <p style={styles.detail}><strong>Name:</strong> {order.shippingAddress.fullName}</p>
            <p style={styles.detail}><strong>Address:</strong> {order.shippingAddress.address}</p>
            <p style={styles.detail}><strong>City:</strong> {order.shippingAddress.city}</p>
            <p style={styles.detail}><strong>Pincode:</strong> {order.shippingAddress.pincode}</p>
            <p style={styles.detail}><strong>Phone:</strong> {order.shippingAddress.phone}</p>
          </div>

          <div style={{ ...styles.card, marginTop: 20 }}>
            <h2 style={styles.cardTitle}>Order Status</h2>
            <div style={styles.statusBadge(order.status)}>{order.status}</div>
            <p style={styles.detail}><strong>Payment:</strong> {order.paymentMethod}</p>
            <p style={styles.detail}><strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}</p>
          </div>

          <button style={styles.backBtn} onClick={() => navigate('/orders')}>View All Orders</button>
          <button style={styles.shopBtn} onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '32px' },
  successBanner: { textAlign: 'center', marginBottom: 36 },
  checkIcon: {
    width: 72, height: 72, borderRadius: '50%', background: '#10b981',
    color: '#fff', fontSize: 36, fontWeight: 900, display: 'flex',
    alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px'
  },
  successTitle: { color: '#fff', fontSize: 26, fontWeight: 800, margin: '0 0 8px' },
  orderId: { color: '#ccc', fontSize: 13 },
  grid: { display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28, maxWidth: 1000, margin: '0 auto' },
  card: { background: '#2a1a0f', borderRadius: 12, padding: 24, border: '1px solid #ff9500' },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: 700, marginBottom: 18 },
  item: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 },
  img: { width: 60, height: 60, objectFit: 'cover', borderRadius: 8 },
  itemName: { color: '#fff', fontSize: 14, fontWeight: 600, margin: 0 },
  itemMeta: { color: '#ccc', fontSize: 12, margin: '4px 0 0' },
  itemTotal: { color: '#ffb84d', fontWeight: 700 },
  hr: { border: 'none', borderTop: '1px solid #666', margin: '16px 0' },
  total: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  detail: { color: '#f5f5f5', fontSize: 14, margin: '0 0 10px' },
  statusBadge: (status) => ({
    display: 'inline-block', padding: '6px 16px', borderRadius: 20,
    background: `${STATUS_COLORS[status]}22`, color: STATUS_COLORS[status],
    fontWeight: 700, fontSize: 14, marginBottom: 14
  }),
  backBtn: {
    width: '100%', background: 'none', border: '1px solid #ff9500', color: '#ffb84d',
    padding: '12px', borderRadius: 8, fontSize: 14, cursor: 'pointer', marginTop: 16
  },
  shopBtn: {
    width: '100%', background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '12px', borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 10
  }
};

export default OrderDetail;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const STATUS_COLORS = {
  Pending: '#f59e0b', Processing: '#3b82f6', Shipped: '#8b5cf6',
  Delivered: '#10b981', Cancelled: '#00d4ff'
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/orders/my').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: '#fff', padding: 40, textAlign: 'center' }}>Loading orders...</div>;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>My Orders</h1>
      {orders.length === 0 ? (
        <div style={styles.empty}>
          <p style={{ color: '#888', fontSize: 18 }}>No orders yet.</p>
          <button style={styles.shopBtn} onClick={() => navigate('/')}>Start Shopping</button>
        </div>
      ) : (
        <div style={styles.list}>
          {orders.map(order => (
            <div key={order._id} style={styles.card} onClick={() => navigate(`/order/${order._id}`)}>
              <div style={styles.cardHeader}>
                <div>
                  <p style={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div style={styles.right}>
                  <span style={{ ...styles.badge, background: `${STATUS_COLORS[order.status]}22`, color: STATUS_COLORS[order.status] }}>
                    {order.status}
                  </span>
                  <p style={styles.total}>₹{order.totalPrice.toLocaleString()}</p>
                </div>
              </div>
              <div style={styles.items}>
                {order.items.slice(0, 3).map((item, i) => (
                  <div key={i} style={styles.itemChip}>
                    <img src={item.image} alt={item.name} style={styles.itemImg}
                      onError={e => e.target.src = 'https://via.placeholder.com/40'} />
                    <span style={styles.itemName}>{item.name} ×{item.quantity}</span>
                  </div>
                ))}
                {order.items.length > 3 && <span style={styles.more}>+{order.items.length - 3} more</span>}
              </div>
              <p style={styles.viewMore}>View Details →</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '40px 32px' },
  title: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 28 },
  list: { display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800, margin: '0 auto' },
  card: {
    background: '#2a1a0f', borderRadius: 12, padding: 24,
    border: '1px solid #ff9500', cursor: 'pointer', transition: 'border-color 0.2s'
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 16 },
  orderId: { color: '#fff', fontWeight: 700, fontSize: 15, margin: 0 },
  date: { color: '#ccc', fontSize: 13, margin: '4px 0 0' },
  right: { textAlign: 'right' },
  badge: { display: 'inline-block', padding: '4px 12px', borderRadius: 20, fontWeight: 700, fontSize: 12 },
  total: { color: '#ffb84d', fontWeight: 800, fontSize: 16, margin: '8px 0 0' },
  items: { display: 'flex', flexWrap: 'wrap', gap: 10 },
  itemChip: { display: 'flex', alignItems: 'center', gap: 8, background: '#2a1a0f', borderRadius: 6, padding: '6px 10px' },
  itemImg: { width: 36, height: 36, objectFit: 'cover', borderRadius: 4 },
  itemName: { color: '#f5f5f5', fontSize: 12 },
  more: { color: '#ccc', fontSize: 12, alignSelf: 'center' },
  viewMore: { color: '#ffb84d', fontSize: 13, margin: '14px 0 0', textAlign: 'right' },
  empty: { textAlign: 'center', paddingTop: 80 },
  shopBtn: {
    marginTop: 16, background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '12px 32px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer'
  }
};

export default MyOrders;

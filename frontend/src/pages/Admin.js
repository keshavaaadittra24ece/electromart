import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CATEGORIES = ['Microcontrollers', 'Sensors', 'Displays', 'Power', 'Components', 'Modules', 'Tools'];
const empty = { name: '', description: '', price: '', originalPrice: '', category: 'Microcontrollers', image: '', stock: 10, tags: '' };

const Admin = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!userInfo?.isAdmin) { navigate('/'); return; }
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    const { data } = await api.get('/products');
    setProducts(data);
  };

  const fetchOrders = async () => {
    const { data } = await api.get('/orders');
    setOrders(data);
  };

  const handleSeed = async () => {
    await api.post('/products/seed/data');
    toast.success('Electronics products seeded!');
    fetchProducts();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
      };
      if (editId) {
        await api.put(`/products/${editId}`, payload);
        toast.success('Product updated!');
      } else {
        await api.post('/products', payload);
        toast.success('Product added!');
      }
      setForm(empty); setEditId(null); setShowForm(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name, description: p.description, price: p.price,
      originalPrice: p.originalPrice || '', category: p.category,
      image: p.image, stock: p.stock, tags: (p.tags || []).join(', ')
    });
    setEditId(p._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    toast.info('Product deleted');
    fetchProducts();
  };

  const handleStatusChange = async (orderId, status) => {
    await api.put(`/orders/${orderId}/status`, { status });
    toast.success('Order status updated');
    fetchOrders();
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>⚙ Admin Dashboard</h1>
        <div style={styles.tabs}>
          <button style={{ ...styles.tab, ...(tab === 'products' ? styles.tabActive : {}) }} onClick={() => setTab('products')}>
            Products ({products.length})
          </button>
          <button style={{ ...styles.tab, ...(tab === 'orders' ? styles.tabActive : {}) }} onClick={() => setTab('orders')}>
            Orders ({orders.length})
          </button>
        </div>
      </div>

      {tab === 'products' && (
        <div>
          <div style={styles.actions}>
            <button style={styles.addBtn} onClick={() => { setForm(empty); setEditId(null); setShowForm(true); }}>
              + Add Product
            </button>
            <button style={styles.seedBtn} onClick={handleSeed}>
              🌱 Seed Demo Electronics Data
            </button>
          </div>

          {showForm && (
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}>{editId ? 'Edit Product' : 'Add New Product'}</h2>
              <form onSubmit={handleSubmit}>
                <div style={styles.formGrid}>
                  {[
                    { key: 'name', label: 'Product Name', type: 'text' },
                    { key: 'price', label: 'Price (₹)', type: 'number' },
                    { key: 'originalPrice', label: 'Original Price (₹) — optional', type: 'number' },
                    { key: 'stock', label: 'Stock', type: 'number' },
                    { key: 'image', label: 'Image URL', type: 'text' },
                    { key: 'tags', label: 'Tags (comma separated)', type: 'text' },
                  ].map(({ key, label, type }) => (
                    <div key={key}>
                      <label style={styles.label}>{label}</label>
                      <input type={type} value={form[key]}
                        required={key !== 'originalPrice' && key !== 'tags'}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                        style={styles.input} />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={styles.label}>Description</label>
                  <textarea value={form.description} required rows={3}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    style={{ ...styles.input, resize: 'vertical' }} />
                </div>
                <div>
                  <label style={styles.label}>Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={styles.input}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                  <button type="submit" style={styles.saveBtn}>{editId ? 'Update' : 'Add Product'}</button>
                  <button type="button" style={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span>Actions</span>
            </div>
            {products.map(p => (
              <div key={p._id} style={styles.tableRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={p.image} alt={p.name} style={styles.thumbImg}
                    onError={e => e.target.src = 'https://via.placeholder.com/40'} />
                  <span style={{ color: '#fff', fontSize: 14 }}>{p.name}</span>
                </div>
                <span style={{ color: '#888' }}>{p.category}</span>
                <span style={{ color: '#00d4ff', fontWeight: 700 }}>₹{p.price.toLocaleString()}</span>
                <span style={{ color: p.stock > 10 ? '#4caf50' : '#f59e0b' }}>{p.stock}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={styles.editBtn} onClick={() => handleEdit(p)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(p._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div style={styles.table}>
          <div style={{ ...styles.tableHeader, gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr' }}>
            <span>Customer</span><span>Items</span><span>Total</span><span>Date</span><span>Status</span>
          </div>
          {orders.map(o => (
            <div key={o._id} style={{ ...styles.tableRow, gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr' }}>
              <div>
                <p style={{ color: '#fff', margin: 0, fontSize: 14 }}>{o.user?.name}</p>
                <p style={{ color: '#888', margin: 0, fontSize: 12 }}>{o.user?.email}</p>
              </div>
              <span style={{ color: '#aaa' }}>{o.items.length} item(s)</span>
              <span style={{ color: '#00d4ff', fontWeight: 700 }}>₹{o.totalPrice.toLocaleString()}</span>
              <span style={{ color: '#888', fontSize: 12 }}>{new Date(o.createdAt).toLocaleDateString('en-IN')}</span>
              <select value={o.status}
                onChange={e => handleStatusChange(o._id, e.target.value)}
                style={{ ...styles.input, padding: '6px', fontSize: 12 }}>
                {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '32px' },
  header: { marginBottom: 28 },
  title: { color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 16 },
  tabs: { display: 'flex', gap: 12 },
  tab: { padding: '10px 24px', borderRadius: 8, border: '1px solid #ff9500', background: '#2a1a0f', color: '#ffb84d', cursor: 'pointer', fontSize: 14, fontWeight: 600 },
  tabActive: { background: '#ffb84d', border: '1px solid #ffb84d', color: '#1a0f05' },
  actions: { display: 'flex', gap: 12, marginBottom: 20 },
  addBtn: { background: '#ffb84d', color: '#1a0f05', border: 'none', padding: '10px 20px', borderRadius: 8, fontSize: 14, fontWeight: 800, cursor: 'pointer' },
  seedBtn: { background: '#2a1a0f', color: '#fff', border: '1px solid #ff9500', padding: '10px 20px', borderRadius: 8, fontSize: 14, cursor: 'pointer' },
  formCard: { background: '#2a1a0f', borderRadius: 12, padding: 28, marginBottom: 24, border: '1px solid #ff9500' },
  formTitle: { color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 20 },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 },
  label: { display: 'block', color: '#ccc', fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: 'uppercase' },
  input: { width: '100%', padding: '10px 12px', background: '#2a1a0f', border: '1px solid #ff9500', borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginBottom: 12 },
  saveBtn: { background: '#ffb84d', color: '#1a0f05', border: 'none', padding: '10px 24px', borderRadius: 8, fontSize: 14, fontWeight: 800, cursor: 'pointer' },
  cancelBtn: { background: 'none', border: '1px solid #ff9500', color: '#ffb84d', padding: '10px 24px', borderRadius: 8, fontSize: 14, cursor: 'pointer' },
  table: { background: '#2a1a0f', borderRadius: 12, overflow: 'hidden', border: '1px solid #ff9500' },
  tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '14px 20px', background: '#ff9500', color: '#1a0f05', fontSize: 12, fontWeight: 700, textTransform: 'uppercase' },
  tableRow: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '16px 20px', alignItems: 'center', borderTop: '1px solid #3a2a1f' },
  thumbImg: { width: 40, height: 40, objectFit: 'cover', borderRadius: 6 },
  editBtn: { background: '#2a1a0f', color: '#ffb84d', border: '1px solid #ff9500', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  deleteBtn: { background: '#ff6f0022', color: '#ff6f00', border: '1px solid #ff6f00', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 }
};

export default Admin;

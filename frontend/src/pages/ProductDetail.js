import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data)).catch(() => navigate('/'));
  }, [id]);

  const handleAddToCart = async () => {
    if (!userInfo) { navigate('/login'); return; }
    await addToCart(product._id, qty);
    toast.success('Added to cart!');
  };

  if (!product) return <div style={{ color: '#fff', padding: 40, textAlign: 'center' }}>Loading...</div>;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.imgSection}>
          <img src={product.image} alt={product.name} style={styles.img}
            onError={e => e.target.src = 'https://via.placeholder.com/400?text=No+Image'} />
          {discount && <div style={styles.discountBanner}>-{discount}% OFF</div>}
        </div>
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <div style={styles.priceRow}>
            <span style={styles.price}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <p style={styles.desc}>{product.description}</p>

          {product.tags && product.tags.length > 0 && (
            <div style={styles.tagsSection}>
              <p style={styles.label}>Specifications</p>
              <div style={styles.tags}>
                {product.tags.map(tag => (
                  <span key={tag} style={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          )}

          <div style={styles.qtySection}>
            <p style={styles.label}>Quantity:</p>
            <div style={styles.qtyControl}>
              <button style={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span style={styles.qtyNum}>{qty}</span>
              <button style={styles.qtyBtn} onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
          </div>

          <div style={styles.stock}>
            {product.stock > 0
              ? <span style={{ color: '#00d4aa' }}>✓ In Stock ({product.stock} units available)</span>
              : <span style={{ color: '#e94560' }}>✗ Out of Stock</span>}
          </div>

          <button
            style={{ ...styles.addBtn, ...(product.stock === 0 ? styles.disabledBtn : {}) }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            🛒 Add to Cart
          </button>

          <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back to Shop</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', padding: '40px 32px' },
  container: {
    maxWidth: 960, margin: '0 auto', display: 'grid',
    gridTemplateColumns: '1fr 1fr', gap: 48, background: '#2a1a0f',
    borderRadius: 16, overflow: 'hidden', border: '1px solid #ff9500'
  },
  imgSection: { height: 460, overflow: 'hidden', position: 'relative', background: '#1a0f05' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  discountBanner: {
    position: 'absolute', top: 16, right: 16, background: '#ff6f00',
    color: '#fff', fontWeight: 800, fontSize: 14, padding: '6px 14px', borderRadius: 6
  },
  info: { padding: '40px 32px 40px 0', display: 'flex', flexDirection: 'column', gap: 14 },
  category: { color: '#ffb84d', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 },
  name: { color: '#fff', fontSize: 26, fontWeight: 800, margin: 0, lineHeight: 1.2 },
  priceRow: { display: 'flex', alignItems: 'baseline', gap: 12 },
  price: { color: '#ffb84d', fontSize: 30, fontWeight: 900 },
  originalPrice: { color: '#666', fontSize: 18, textDecoration: 'line-through' },
  desc: { color: '#f5f5f5', fontSize: 14, lineHeight: 1.7, margin: 0 },
  label: { color: '#ccc', fontSize: 12, fontWeight: 600, margin: '0 0 8px', textTransform: 'uppercase' },
  tagsSection: {},
  tags: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  tag: {
    background: '#2a1a0f', color: '#ffb84d', fontSize: 12, padding: '4px 12px',
    borderRadius: 6, fontWeight: 600, border: '1px solid #ff9500'
  },
  qtySection: {},
  qtyControl: { display: 'flex', alignItems: 'center', gap: 16 },
  qtyBtn: {
    width: 36, height: 36, borderRadius: '50%', border: '1px solid #ff9500',
    background: '#2a1a0f', color: '#ffb84d', fontSize: 18, cursor: 'pointer', fontWeight: 700
  },
  qtyNum: { color: '#fff', fontSize: 18, fontWeight: 700, minWidth: 20, textAlign: 'center' },
  stock: { fontSize: 14, fontWeight: 500 },
  addBtn: {
    background: '#ffb84d', color: '#1a0f05', border: 'none', padding: '14px 0',
    borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer', width: '100%'
  },
  disabledBtn: { background: '#555', color: '#888', cursor: 'not-allowed' },
  backBtn: {
    background: 'none', border: '1px solid #ff9500', color: '#ffb84d',
    padding: '10px 0', borderRadius: 8, fontSize: 14, cursor: 'pointer', width: '100%'
  }
};

export default ProductDetail;

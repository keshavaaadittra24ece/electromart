import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!userInfo) { navigate('/login'); return; }
    await addToCart(product._id);
    toast.success('Added to cart!');
  };

  return (
    <div style={styles.card} onClick={() => navigate(`/product/${product._id}`)}>
      <div style={styles.imgWrap}>
        <img src={product.image} alt={product.name} style={styles.img}
          onError={e => e.target.src = 'https://via.placeholder.com/300x220?text=No+Image'} />
        <span style={styles.categoryBadge}>{product.category}</span>
        {discount && <span style={styles.discountBadge}>-{discount}%</span>}
      </div>
      <div style={styles.body}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.desc}>{product.description.slice(0, 65)}...</p>
        {product.tags && product.tags.length > 0 && (
          <div style={styles.tags}>
            {product.tags.slice(0, 3).map(tag => (
              <span key={tag} style={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
        <div style={styles.footer}>
          <div>
            <span style={styles.price}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            style={{ ...styles.btn, ...(loading || product.stock === 0 ? styles.btnDisabled : {}) }}
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : '+ Cart'}
          </button>
        </div>
        <div style={styles.stockInfo}>
          {product.stock > 50
            ? <span style={{ color: '#00d4aa' }}>✓ In Stock</span>
            : product.stock > 0
              ? <span style={{ color: '#f59e0b' }}>Only {product.stock} left</span>
              : <span style={{ color: '#e94560' }}>Out of Stock</span>
          }
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: '#2a1a0f', borderRadius: 12, overflow: 'hidden',
    cursor: 'pointer', border: '1px solid #ff9500',
    transition: 'transform 0.2s, border-color 0.2s'
  },
  imgWrap: { position: 'relative', height: 200, overflow: 'hidden', background: '#1a0f05' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  categoryBadge: {
    position: 'absolute', top: 10, left: 10, background: '#ffb84d',
    color: '#1a0f05', fontSize: 11, fontWeight: 700, padding: '3px 8px',
    borderRadius: 4, textTransform: 'uppercase', letterSpacing: 0.5
  },
  discountBadge: {
    position: 'absolute', top: 10, right: 10, background: '#ff6f00',
    color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4
  },
  body: { padding: '14px 16px' },
  name: { color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 6px', lineHeight: 1.3 },
  desc: { color: '#ccc', fontSize: 12, margin: '0 0 10px', lineHeight: 1.5 },
  tags: { display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 },
  tag: {
    background: '#2a1a0f', color: '#ffb84d', fontSize: 10, padding: '2px 7px',
    borderRadius: 4, fontWeight: 600, letterSpacing: 0.3
  },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  price: { color: '#ffb84d', fontSize: 17, fontWeight: 800 },
  originalPrice: { color: '#666', fontSize: 12, textDecoration: 'line-through', marginLeft: 6 },
  stockInfo: { fontSize: 11, fontWeight: 500 },
  btn: {
    background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '7px 14px', borderRadius: 6, cursor: 'pointer',
    fontSize: 12, fontWeight: 700
  },
  btnDisabled: { background: '#555', color: '#888', cursor: 'not-allowed' }
};

export default ProductCard;

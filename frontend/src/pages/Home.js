import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Microcontrollers', 'Sensors', 'Displays', 'Power', 'Components', 'Modules', 'Tools'];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.append('category', category);
      if (search) params.append('search', search);
      if (sort) params.append('sort', sort);
      const { data } = await api.get(`/products?${params}`);
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [category, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div style={styles.page}>
      {/* Hero Banner */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroEyebrow}>🔧 Components · Modules · Dev Boards</p>
          <h1 style={styles.heroTitle}>Build the <span style={styles.accent}>Future</span></h1>
          <p style={styles.heroSub}>ESP32, Arduino, sensors, displays and everything you need for your next electronics project</p>
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search ESP32, DHT22, OLED, motors..."
              style={styles.searchInput}
            />
            <button type="submit" style={styles.searchBtn}>Search</button>
          </form>
        </div>
        <div style={styles.heroBadges}>
          {['WiFi', 'Bluetooth', 'I2C', 'SPI', 'UART', 'PWM'].map(tag => (
            <span key={tag} style={styles.heroBadge}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Category + Sort bar */}
      <div style={styles.filters}>
        <div style={styles.cats}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              style={{ ...styles.catBtn, ...(category === cat ? styles.catActive : {}) }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} style={styles.sortSelect}>
          <option value="">Sort: Latest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div style={styles.center}>
          <div style={styles.spinner}></div>
        </div>
      ) : products.length === 0 ? (
        <div style={styles.center}>
          <p style={{ color: '#888', fontSize: 18 }}>No products found.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', background: '#1a0f05' },
  hero: {
    background: 'linear-gradient(135deg, #1a0f05 0%, #ff8c00 60%, #ff6f00 100%)',
    padding: '52px 32px 40px', borderBottom: '1px solid #ff9500'
  },
  heroContent: { maxWidth: 640, margin: '0 auto', textAlign: 'center' },
  heroEyebrow: { color: '#ffb84d', fontSize: 13, fontWeight: 700, letterSpacing: 1, marginBottom: 12 },
  heroTitle: { color: '#fff', fontSize: 44, fontWeight: 900, margin: '0 0 12px', lineHeight: 1.1 },
  accent: { color: '#ffb84d' },
  heroSub: { color: '#f5f5f5', fontSize: 15, margin: '0 0 28px', lineHeight: 1.6 },
  searchForm: { display: 'flex', justifyContent: 'center', gap: 0, maxWidth: 500, margin: '0 auto' },
  searchInput: {
    flex: 1, padding: '12px 18px', fontSize: 14, border: 'none',
    borderRadius: '8px 0 0 8px', background: '#fff', outline: 'none', color: '#111'
  },
  searchBtn: {
    background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '12px 24px', borderRadius: '0 8px 8px 0', cursor: 'pointer', fontWeight: 800, fontSize: 14
  },
  heroBadges: { display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 },
  heroBadge: {
    background: '#ff9500', color: '#fff', fontSize: 11, fontWeight: 700,
    padding: '4px 10px', borderRadius: 4, letterSpacing: 0.5, border: '1px solid #ffb84d'
  },
  filters: {
    padding: '16px 32px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
    background: '#ff8c00', borderBottom: '1px solid #ffb84d'
  },
  cats: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  catBtn: {
    background: '#2a1a0f', color: '#ffb84d', border: '1px solid #ff9500',
    padding: '7px 16px', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 500
  },
  catActive: { background: '#ffb84d', color: '#1a0f05', border: '1px solid #ffb84d', fontWeight: 700 },
  sortSelect: {
    background: '#2a1a0f', color: '#ffb84d', border: '1px solid #ff9500',
    padding: '8px 14px', borderRadius: 8, fontSize: 13, cursor: 'pointer', outline: 'none'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: 24, padding: '32px'
  },
  center: { display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 80 },
  spinner: {
    width: 40, height: 40, border: '4px solid #333',
    borderTop: '4px solid #ffb84d', borderRadius: '50%',
    animation: 'spin 0.8s linear infinite'
  }
};

export default Home;

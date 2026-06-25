import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { fetchCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      await fetchCart();
      toast.success(`Welcome back, ${data.name}!`);
      navigate(data.isAdmin ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>⚡</div>
        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.sub}>Sign in to your ElectroShop account</p>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input type="email" value={form.email} required
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com" style={styles.input} />
          <label style={styles.label}>Password</label>
          <input type="password" value={form.password} required
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="Your password" style={styles.input} />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={styles.footer}>
          Don't have an account? <Link to="/register" style={styles.linkText}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#1a0f05', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#2a1a0f', borderRadius: 16, padding: '48px 40px', width: 400, border: '1px solid #ff9500', textAlign: 'center' },
  logo: { fontSize: 52, marginBottom: 12 },
  title: { color: '#fff', fontSize: 24, fontWeight: 800, margin: '0 0 8px' },
  sub: { color: '#ccc', fontSize: 14, margin: '0 0 28px' },
  label: { display: 'block', textAlign: 'left', color: '#ccc', fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: 'uppercase' },
  input: {
    width: '100%', padding: '12px 14px', background: '#2a1a0f', border: '1px solid #ff9500',
    borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', marginBottom: 18, boxSizing: 'border-box'
  },
  btn: {
    width: '100%', background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '13px', borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer', marginTop: 4
  },
  footer: { color: '#ccc', fontSize: 14, marginTop: 20 },
  linkText: { color: '#ffb84d', textDecoration: 'none', fontWeight: 600 }
};

export default Login;

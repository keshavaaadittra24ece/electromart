import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { fetchCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password });
      login(data);
      await fetchCart();
      toast.success(`Account created! Welcome, ${data.name}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>⚡</div>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.sub}>Join ElectroShop — your electronics hub</p>
        <form onSubmit={handleSubmit}>
          {[
            { field: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
            { field: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            { field: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters' },
            { field: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password' },
          ].map(({ field, label, type, placeholder }) => (
            <div key={field}>
              <label style={styles.label}>{label}</label>
              <input type={type} value={form[field]} required
                onChange={e => setForm({ ...form, [field]: e.target.value })}
                placeholder={placeholder} style={styles.input} />
            </div>
          ))}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.linkText}>Sign In</Link>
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
    borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', marginBottom: 16, boxSizing: 'border-box'
  },
  btn: {
    width: '100%', background: '#ffb84d', color: '#1a0f05', border: 'none',
    padding: '13px', borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer', marginTop: 8
  },
  footer: { color: '#ccc', fontSize: 14, marginTop: 20 },
  linkText: { color: '#ffb84d', textDecoration: 'none', fontWeight: 600 }
};

export default Register;

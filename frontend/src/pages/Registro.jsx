import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../utils/authContext';

export default function Registro() {
  const { setUser } = useAuth();
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await axios.post('http://localhost:4000/auth/register', form);
      setUser({ ...res.data.user, token: res.data.token });
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error en el registro');
    }
  };

  const mainBg = '#f6f5f3';
  const cardBg = '#222';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const muted = '#888';

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '60px auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #ccc', padding: 32 }}>
      <h2 style={{ textAlign: 'center', color: cardBg, fontSize: 32, marginBottom: 8 }}>Registro</h2>
      <p style={{ textAlign: 'center', color: muted, marginBottom: 24 }}>Crea tu cuenta para comenzar</p>
      <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} />
      <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button style={{ background: accent, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 'bold', fontSize: 16, width: '100%', cursor: 'pointer' }} type="submit">Registrarse</button>
      {msg && <div style={{ color: '#f44336', marginTop: 10 }}>{msg}</div>}
    </form>
  );
}

import { useState } from 'react';
import { useAuth } from '../utils/authContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const mainBg = '#f6f5f3';
  const cardBg = '#222';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const muted = '#888';

  return (
    <form onSubmit={e => { e.preventDefault(); login(email, password); }} style={{ maxWidth: 400, margin: '60px auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #ccc', padding: 32 }}>
      <h2 style={{ textAlign: 'center', color: cardBg, fontSize: 32, marginBottom: 8 }}>Iniciar Sesión</h2>
      <p style={{ textAlign: 'center', color: muted, marginBottom: 24 }}>Accede con tu cuenta</p>
      <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
      <button style={{ background: accent, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 'bold', fontSize: 16, width: '100%', cursor: 'pointer' }} type="submit">Login</button>
    </form>
  );
}

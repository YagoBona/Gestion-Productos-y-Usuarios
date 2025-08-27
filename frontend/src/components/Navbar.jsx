import { Link } from 'react-router-dom';
import { useAuth } from '../utils/authContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const mainBg = '#f6f5f3';
  const cardBg = '#222';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const muted = '#888';

  return (
    <nav style={{ background: cardBg, color: accent, padding: '18px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32, boxShadow: '0 2px 8px #ccc', fontSize: 18 }}>
      <Link style={{ color: accent, textDecoration: 'none', fontWeight: 'bold', fontSize: 22, letterSpacing: 1 }} to="/">Gestion</Link>
      <Link style={{ color: '#fff', textDecoration: 'none', padding: '6px 18px', borderRadius: 8, background: window.location.pathname === '/' ? accent : 'transparent', fontWeight: 'bold' }} to="/">Inicio</Link>
      {!user && <>
        <Link style={{ color: '#fff', textDecoration: 'none', padding: '6px 18px', borderRadius: 8, background: window.location.pathname === '/inicio-sesion' ? accent : 'transparent', fontWeight: 'bold' }} to="/inicio-sesion">Login</Link>
        <Link style={{ color: '#fff', textDecoration: 'none', padding: '6px 18px', borderRadius: 8, background: window.location.pathname === '/registro' ? accent : 'transparent', fontWeight: 'bold' }} to="/registro">Registro</Link>
      </>}
      {user && <>
        <Link style={{ color: '#fff', textDecoration: 'none', padding: '6px 18px', borderRadius: 8, background: window.location.pathname.startsWith('/productos') ? accent : 'transparent', fontWeight: 'bold' }} to="/productos">Productos</Link>
        <Link style={{ color: '#fff', textDecoration: 'none', padding: '6px 18px', borderRadius: 8, background: window.location.pathname.startsWith('/usuarios') ? accent : 'transparent', fontWeight: 'bold' }} to="/usuarios">Usuarios</Link>
        <span style={{marginLeft:10, background: accent, color: cardBg, padding:'6px 16px', borderRadius:8, fontWeight:'bold', fontSize:16, display:'flex', alignItems:'center', gap:8}}>{user.nombre} <span style={{background:'#d32f2f', color:'#fff', borderRadius:6, padding:'2px 8px', fontWeight:'bold', fontSize:15}}>{user.rol}</span></span>
        <button style={{ background: muted, color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 8, fontWeight: 'bold', fontSize: 16, marginLeft: 18, cursor: 'pointer' }} onClick={logout}>Cerrar Sesión</button>
      </>}
    </nav>
  );
}

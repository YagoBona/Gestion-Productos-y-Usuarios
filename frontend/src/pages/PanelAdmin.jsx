import { useEffect, useState } from 'react';
import { useAuth } from '../utils/authContext';

export default function PanelAdmin() {
  const { user } = useAuth();
  const mainBg = '#f6f5f3';
  const cardBg = '#fff';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const text = '#222';
  const muted = '#888';

  const [stats, setStats] = useState({ productos: 0, usuarios: 0, admins: 0 });
  useEffect(() => {
    if (user?.rol === 'admin') {
      Promise.all([
        fetch('http://localhost:4000/productos', { headers: { Authorization: `Bearer ${user.token}` } })
          .then(r => r.json()).then(d => d.productos?.length || 0),
        fetch('http://localhost:4000/usuarios', { headers: { Authorization: `Bearer ${user.token}` } })
          .then(r => r.json()).then(d => Array.isArray(d.usuarios) ? d.usuarios.length : 0),
        fetch('http://localhost:4000/usuarios', { headers: { Authorization: `Bearer ${user.token}` } })
          .then(r => r.json()).then(d => Array.isArray(d.usuarios) ? d.usuarios.filter(u => u.rol === 'admin').length : 0)
      ]).then(([productos, usuarios, admins]) => setStats({ productos, usuarios, admins }));
    }
  }, [user]);

  if (!user || user.rol !== 'admin') return <div style={{ textAlign: 'center', marginTop: 60, color: text, fontSize: 24 }}>No autorizado</div>;

  const cards = [
    { title: 'Productos', value: stats.productos, subtitle: `${stats.productos === 1 ? '1 producto' : stats.productos + ' productos'}`, icon: <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M3 7.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5M3 7.5v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M3 7.5h18" stroke="#bfa77a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
    { title: 'Usuarios', value: stats.usuarios, subtitle: `${stats.usuarios === 1 ? '1 usuario' : stats.usuarios + ' usuarios'}`, icon: <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" stroke="#bfa77a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="7" r="4" stroke="#bfa77a" strokeWidth="2"/></svg> },
    { title: 'Administradores', value: stats.admins, subtitle: `${stats.admins === 1 ? '1 admin' : stats.admins + ' admins'}`, icon: <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" stroke="#bfa77a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="16" cy="7" r="4" stroke="#bfa77a" strokeWidth="2"/></svg> },
  ];

  return (
    <div style={{ minHeight: '80vh', background: mainBg, padding: '40px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', background: cardBg, borderRadius: 16, boxShadow: '0 2px 16px #ccc', padding: 32 }}>
        <h1 style={{ textAlign: 'center', color: text, fontSize: 38, fontWeight: 'bold', marginBottom: 10 }}>
          Panel de Administración
        </h1>
        <p style={{ textAlign: 'center', color: muted, fontSize: 20, marginBottom: 40 }}>
          Resumen de datos y gestión avanzada
        </p>
        <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
          {cards.map((stat, i) => (
            <div key={i} style={{ flex: '1 1 220px', minWidth: 220, background: mainBg, borderRadius: 16, border: `1.5px solid ${border}`, boxShadow: '0 2px 8px #eee', padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}>
              <span style={{ position: 'absolute', top: 24, right: 24 }}>{stat.icon}</span>
              <span style={{ color: muted, fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>{stat.title}</span>
              <span style={{ color: text, fontSize: 32, fontWeight: 'bold', marginBottom: 6 }}>{stat.value}</span>
              <span style={{ color: muted, fontSize: 15 }}>{stat.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useAuth } from '../utils/authContext';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Toast from '../components/Toast';

export default function Usuarios() {
  const { user } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [editRol, setEditRol] = useState({});
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user?.rol === 'admin') {
      axios.get('http://localhost:4000/usuarios', { headers: { Authorization: `Bearer ${user.token}` } })
        .then(res => setUsuarios(res.data.usuarios || []));
    }
  }, [user]);

  const handleChange = (id, rol) => setEditRol({ ...editRol, [id]: rol });
  const handleSave = (id) => {
    axios.put(`http://localhost:4000/usuarios/${id}/rol`, { rol: editRol[id] }, { headers: { Authorization: `Bearer ${user.token}` } })
      .then(() => setToast({ message: 'Rol actualizado', type: 'success' }))
      .catch(() => setToast({ message: 'Error al actualizar rol', type: 'error' }));
  };

  if (user?.rol !== 'admin') return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f6f5f3'
    }}>
      <div style={{
        background: '#222',
        color: '#fff',
        padding: '48px 64px',
        borderRadius: 18,
        boxShadow: '0 2px 16px #ccc',
        textAlign: 'center',
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: 1,
        border: '2px solid #bfa77a'
      }}>
        No autorizado
      </div>
    </div>
  );

  const filtered = usuarios.filter(u => u.nombre.toLowerCase().includes(search.toLowerCase()));

  const mainBg = '#f6f5f3';
  const cardBg = '#222';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const muted = '#888';

  return (
    <div style={{ minHeight: '80vh', background: mainBg, padding: '40px 0' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #ccc', padding: 32 }}>
        <h2 style={{ textAlign: 'center', color: cardBg, fontSize: 32, marginBottom: 8 }}>Usuarios</h2>
        <p style={{ textAlign: 'center', color: muted, marginBottom: 24 }}>Gestión de roles y usuarios</p>
        <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} placeholder="Buscar usuario..." value={search} onChange={e => setSearch(e.target.value)} />
        {toast && <Toast {...toast} />}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10, background: mainBg, borderRadius: 8, overflow: 'hidden' }}>
          <thead>
            <tr style={{ background: accent, color: '#fff' }}>
              <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Nombre</th>
              <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Rol</th>
              <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} style={{ background: '#fff', color: cardBg }}>
                <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}>{u.nombre} <span style={{fontWeight:'bold', color: accent}}>[{u.rol}]</span></td>
                <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}>
                  <select style={{ padding: 8, borderRadius: 8, border: `1px solid ${border}`, fontSize: 15, background: mainBg }} value={editRol[u.id] || u.rol} onChange={e => handleChange(u.id, e.target.value)}>
                    <option value="admin">Admin</option>
                    <option value="cliente">Cliente</option>
                    <option value="moderador">Moderador</option>
                  </select>
                </td>
                <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}><button style={{ background: accent, color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 8, fontWeight: 'bold', fontSize: 15, cursor: 'pointer' }} onClick={() => handleSave(u.id)}>Guardar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

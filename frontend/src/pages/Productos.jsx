import { useAuth } from '../utils/authContext';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Toast from '../components/Toast';

export default function Productos() {
  const { user } = useAuth();
  const [productos, setProductos] = useState([]);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user) {
      axios.get('http://localhost:4000/productos', { headers: { Authorization: `Bearer ${user.token}` } })
        .then(res => setProductos(res.data.productos || []));
    }
  }, [user]);

  const handleDelete = (id) => {
    if (!window.confirm('¿Seguro que quieres borrar este producto?')) return;
    axios.delete(`http://localhost:4000/productos/${id}`, { headers: { Authorization: `Bearer ${user.token}` } })
      .then(() => {
        setProductos(productos.filter(p => p.id !== id));
        setToast({ message: 'Producto eliminado', type: 'success' });
      })
      .catch(() => setToast({ message: 'Error al eliminar', type: 'error' }));
  };

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nombre: '', precio: '' });
  const [editId, setEditId] = useState(null);

  const filtered = productos.filter(p => p.nombre.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = () => {
    setForm({ nombre: '', precio: '' });
    setEditId(null);
    setShowForm(true);
  };

  const handleEdit = (prod) => {
    setForm({ nombre: prod.nombre, precio: prod.precio });
    setEditId(prod.id);
    setShowForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.precio) return setToast({ message: 'Completa todos los campos', type: 'error' });
    if (editId) {
      axios.put(`http://localhost:4000/productos/${editId}`, form, { headers: { Authorization: `Bearer ${user.token}` } })
        .then(res => {
          setProductos(productos.map(p => p.id === editId ? res.data.producto : p));
          setToast({ message: 'Producto editado', type: 'success' });
          setShowForm(false);
        })
        .catch(() => setToast({ message: 'Error al editar', type: 'error' }));
    } else {
      axios.post('http://localhost:4000/productos', form, { headers: { Authorization: `Bearer ${user.token}` } })
        .then(res => {
          setProductos([...productos, res.data.producto]);
          setToast({ message: 'Producto creado', type: 'success' });
          setShowForm(false);
        })
        .catch(() => setToast({ message: 'Error al crear', type: 'error' }));
    }
  };

  const mainBg = '#f6f5f3';
  const cardBg = '#222';
  const accent = '#bfa77a';
  const border = '#e0dedb';
  const text = '#222';
  const muted = '#888';

  return (
    <div style={{ minHeight: '80vh', background: mainBg, padding: '40px 0' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #ccc', padding: 32 }}>
        <h2 style={{ textAlign: 'center', color: cardBg, fontSize: 32, marginBottom: 8 }}>Productos</h2>
        <p style={{ textAlign: 'center', color: muted, marginBottom: 24 }}>Gestiona el inventario de productos</p>
        <input style={{ marginBottom: 18, padding: 10, width: '100%', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, background: mainBg }} placeholder="Buscar productos..." value={search} onChange={e => setSearch(e.target.value)} />
        {toast && <Toast {...toast} />}
        {user?.rol === 'admin' && <button style={{ background: accent, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, marginBottom: 18, fontWeight: 'bold', fontSize: 16, cursor: 'pointer', float: 'right' }} onClick={handleCreate}>+ Nuevo Producto</button>}
        {showForm && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(34,34,34,0.25)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <form onSubmit={handleFormSubmit} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #bbb', padding: 32, minWidth: 340, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', position: 'relative' }}>
              <h3 style={{ color: cardBg, fontSize: 22, marginBottom: 8 }}>{editId ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <input style={{ padding: 10, borderRadius: 8, border: `1px solid ${border}`, width: '100%', fontSize: 16, background: mainBg }} placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} />
              <input style={{ padding: 10, borderRadius: 8, border: `1px solid ${border}`, width: '100%', fontSize: 16, background: mainBg }} placeholder="Precio" type="number" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} />
              <div style={{ display: 'flex', gap: 12, width: '100%', justifyContent: 'center' }}>
                <button style={{ background: cardBg, color: accent, border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }} type="submit">{editId ? 'Editar' : 'Crear'}</button>
                <button style={{ background: muted, color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }} type="button" onClick={() => setShowForm(false)}>Cancelar</button>
              </div>
            </form>
          </div>
        )}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', margin: '60px 0' }}>
            <div style={{ fontSize: 64, color: accent, marginBottom: 16 }}>
              <svg width="64" height="64" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M3 7.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5M3 7.5v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M3 7.5h18" stroke="#bfa77a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 style={{ color: cardBg, fontSize: 24, marginBottom: 8 }}>No hay productos</h3>
            <p style={{ color: muted, fontSize: 18 }}>Comienza agregando tu primer producto</p>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10, background: mainBg, borderRadius: 8, overflow: 'hidden' }}>
            <thead>
              <tr style={{ background: accent, color: '#fff' }}>
                <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Nombre</th>
                <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Precio</th>
                <th style={{ padding: 12, border: 'none', fontWeight: 'bold', fontSize: 16 }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ background: '#fff', color: text }}>
                  <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}>{p.nombre}</td>
                  <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}>{p.precio}</td>
                  <td style={{ padding: 12, borderBottom: `1px solid ${border}` }}>
                    {user?.rol === 'admin' && <>
                      <button style={{ background: accent, color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 8, marginRight: 8, fontWeight: 'bold', fontSize: 15, cursor: 'pointer' }} onClick={() => handleEdit(p)}>Editar</button>
                      <button style={{ background: cardBg, color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 8, fontWeight: 'bold', fontSize: 15, cursor: 'pointer' }} onClick={() => handleDelete(p.id)}>Eliminar</button>
                    </>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

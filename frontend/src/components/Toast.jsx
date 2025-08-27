import { useState } from 'react';
export default function Toast({ message, type }) {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div style={{ background: type === 'error' ? '#f44336' : '#4caf50', color: '#fff', padding: 12, margin: '10px 0', borderRadius: 6, boxShadow: '0 2px 8px #ccc', position: 'relative' }}>
      {message}
      <button style={{ position: 'absolute', right: 10, top: 8, background: 'transparent', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }} onClick={() => setShow(false)}>×</button>
    </div>
  );
}

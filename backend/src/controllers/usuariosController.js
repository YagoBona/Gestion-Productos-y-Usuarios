import { usuarios } from '../models/usuarios.js';

export function getUsuarios(req, res) {
  res.json({ usuarios });
}

export function updateRol(req, res) {
  const { id } = req.params;
  const { rol } = req.body;
  const user = usuarios.find(u => u.id == id);
  if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });
  user.rol = rol;
  res.json({ msg: 'Rol actualizado', usuario: user });
}

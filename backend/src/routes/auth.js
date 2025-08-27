import express from 'express';
import jwt from 'jsonwebtoken';
import { usuarios } from '../models/usuarios.js';
const router = express.Router();


router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = usuarios.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ msg: 'Credenciales inválidas' });
  const token = jwt.sign({ id: user.id, rol: user.rol, nombre: user.nombre }, process.env.JWT_SECRET, { expiresIn: '2h' });
  res.json({ token, user: { id: user.id, nombre: user.nombre, rol: user.rol } });
});

// Registro de usuario
router.post('/register', (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) return res.status(400).json({ msg: 'Todos los campos son obligatorios' });
  if (usuarios.find(u => u.email === email)) return res.status(409).json({ msg: 'El email ya está registrado' });
  const nuevo = { id: usuarios.length + 1, nombre, email, password, rol: 'cliente' };
  usuarios.push(nuevo);
  const token = jwt.sign({ id: nuevo.id, rol: nuevo.rol, nombre: nuevo.nombre }, process.env.JWT_SECRET, { expiresIn: '2h' });
  res.json({ token, user: { id: nuevo.id, nombre: nuevo.nombre, rol: nuevo.rol } });
});

export default router;

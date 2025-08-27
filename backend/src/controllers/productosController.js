import { productos } from '../models/productos.js';

export function getProductos(req, res) {
  res.json({ productos });
}

export function createProducto(req, res) {
  const { nombre, precio } = req.body;
  const nuevo = { id: productos.length + 1, nombre, precio };
  productos.push(nuevo);
  res.json({ msg: 'Producto creado', producto: nuevo });
}

export function updateProducto(req, res) {
  const { id } = req.params;
  const { nombre, precio } = req.body;
  const prod = productos.find(p => p.id == id);
  if (!prod) return res.status(404).json({ msg: 'No encontrado' });
  prod.nombre = nombre;
  prod.precio = precio;
  res.json({ msg: 'Producto actualizado', producto: prod });
}

export function deleteProducto(req, res) {
  const { id } = req.params;
  const idx = productos.findIndex(p => p.id == id);
  if (idx === -1) return res.status(404).json({ msg: 'No encontrado' });
  productos.splice(idx, 1);
  res.json({ msg: 'Producto eliminado' });
}

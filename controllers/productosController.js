const db = require('../db/connection');

exports.listarProductos = (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.crearProducto = (req, res) => {
  const { nombre, precio, stock } = req.body;
  db.query(
    'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ id: result.insertId, nombre, precio, stock });
    }
  );
};

exports.actualizarProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock } = req.body;
  db.query(
    'UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?',
    [nombre, precio, stock, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ mensaje: 'Producto actualizado' });
    }
  );
};

exports.eliminarProducto = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM productos WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: 'Producto eliminado' });
  });
};
module.exports = function (req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'Token requerido' });

  // Validación ficticia
  if (token !== 'abc123') return res.status(403).json({ error: 'Token inválido' });

  next();
};
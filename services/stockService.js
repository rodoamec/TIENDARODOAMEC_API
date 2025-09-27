exports.validarStock = (stock) => {
  return stock >= 0;
};

exports.actualizarStock = (db, id, cantidad) => {
  return new Promise((resolve, reject) => {
    db.query(
      'UPDATE productos SET stock = stock - ? WHERE id = ?',
      [cantidad, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};
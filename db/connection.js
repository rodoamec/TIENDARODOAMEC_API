const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // se coloca contraseña dependiendo la base de datos
  database: 'tiendaRodoamec'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Conectado a tiendaRodoamec');
});

module.exports = connection;
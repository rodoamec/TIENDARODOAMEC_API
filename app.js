const express = require('express');
const cors = require('cors');
const productosRoutes = require('./routes/productos');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/productos', productosRoutes);

app.listen(3000, () => {
  console.log('Servidor Rodoamec corriendo en puerto 3000');
});
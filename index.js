const express = require('express');
const app = express();
const PORT = 3000;

// Esta es nuestra primera ruta (endpoint)
app.get('/', (req, res) => {
    res.send('¡El servidor de Pago Equitativo está vivo! 💰🚀');
});

// Le decimos al servidor que se quede "escuchando" en el puerto 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
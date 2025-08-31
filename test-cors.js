const express = require("express");

const app = express();
const port = 3000;

// Configuración CORS más permisiva para desarrollo
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

// Ruta de prueba simple
app.get('/api/test', (req, res) => {
  res.json({ message: 'CORS funcionando correctamente!', timestamp: new Date().toISOString() });
});

// Ruta de prueba para session
app.get('/api/session', (req, res) => {
  res.json({
    user: "0x0000000000000000000000000000000000000000",
    deposit: "0.0",
    unitPrice: "0.0",
    unitsConsumed: "0",
    totalCost: "0.0",
    availableRefund: "0.0",
    isActive: false,
    startTime: "1969-12-31T21:00:00.000Z"
  });
});

app.listen(port, () => {
  console.log(`🚀 API de prueba en http://localhost:${port}`);
  console.log(`📱 Frontend debería estar en http://localhost:3001`);
  console.log(`🧪 Ruta de prueba: http://localhost:${port}/api/test`);
});

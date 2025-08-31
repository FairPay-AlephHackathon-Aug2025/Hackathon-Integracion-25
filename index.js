const express = require("express");
const routes = require("./src/routes");

const app = express();
const port = process.env.PORT || 3000;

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

app.use("/api", routes);

app.listen(port, () => {
  console.log(`🚀 API en http://localhost:${port}`);
  console.log(`📱 Frontend debería estar en http://localhost:3001`);
});
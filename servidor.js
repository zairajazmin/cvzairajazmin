
const express = require('express');
const path = require('path');
const app = express();
const port = 3002;



app.use(express.static(path.join(__dirname,'publico')));

app.get("/", (req, res) => {
  const filePath = path.join(__dirname, 'publico', 'index.html');

  console.log(path.join(__dirname, 'publico', 'index.html'));
  try {
    
    console.log("Contenido de index.html:\n");
    res.sendFile(filePath);
  } catch (error) {
    console.error("Error al leer index.html:", error.message);
    res.status(500).send("No se pudo cargar la página principal.");
  }
});

app.listen(port, () => {
    console.log("Servidor funcionando en el puerto 3002");
})
const express = require('express');
const path = require('path');
const app = express();
const port = 5000;

app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 


app.get('/datos', (req, res) => {
    res.json({ 
        nombre: 'Carlos',
        carrera: 'Ingeniería en Sistemas'
     });

});

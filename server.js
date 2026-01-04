const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configuración de la conexión
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Tu usuario de MySQL
    password: 'Kali1357',      // Tu contraseña de MySQL
    database: 'sistema_usuarios'
});

db.connect(err => {
    if (err) throw err;
    console.log('Conectado a la base de datos MySQL');
});

// Ruta para recibir los datos del formulario
app.post('/registro', (req, res) => {
    const { nombre, email } = req.body;
    const query = 'INSERT INTO usuarios (nombre, email) VALUES (?, ?)';
    
    db.query(query, [nombre, email], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send({ message: 'Usuario registrado con éxito', id: result.insertId });
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
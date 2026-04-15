const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose'); // Agregamos Mongoose
const cors = require('cors'); // Agregamos CORS

const app = express();
app.use(cors());
app.use(express.json()); // Permite al servidor entender datos en formato JSON

const PORT = 3000;
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

// Configuración de la Base de Datos
// process.env.MONGO_URI buscará la variable de entorno que le daremos con Docker
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bitacora';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Conectado exitosamente a MongoDB'))
    .catch(err => console.error('Error conectando a la DB:', err));

// Creamos la estructura de nuestra colección en MongoDB
const VisitaSchema = new mongoose.Schema({ 
    nombre: String, 
    fecha: { type: Date, default: Date.now } 
});
const Visita = mongoose.model('Visita', VisitaSchema);

// Ruta para recibir los datos del Frontend
app.post('/api/visitas', async (req, res) => {
    const { nombre } = req.body;
    const date = new Date();
    const timestamp = date.toISOString().replace('T', ' ').substring(0, 19);
    
    try {
        // 1. Guardar en Base de Datos
        const nuevaVisita = new Visita({ nombre });
        await nuevaVisita.save();

        // 2. Guardar Log de ÉXITO
        const logMessage = `[${timestamp}] INFO: Visita de ${nombre} registrada en DB\n`;
        fs.appendFileSync(path.join(logDir, 'app.log'), logMessage);
        
        res.status(201).send({ mensaje: 'Visita registrada' });

    } catch (error) {
        // 3. Guardar Log de ERROR (Cumple con el ejemplo exacto de tu rúbrica)
        const errorLog = `[${timestamp}] ERROR: Fallo en conexión a base de datos - ${error.message}\n`;
        fs.appendFileSync(path.join(logDir, 'app.log'), errorLog);
        
        res.status(500).send({ error: 'Fallo al guardar en la base de datos' });
    }
});

app.listen(PORT, () => console.log(`Backend corriendo en puerto ${PORT}`));

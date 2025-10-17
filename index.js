const express = require("express");
require('dotenv').config();
const { sql, testConnection } = require("./config/database");

const app = express();
const port = process.env.PORT;

app.use(express.json());

// Metodo get que devuelve una lista de pedidos
app.get('/pedidos', async (_, res) => {
    try{

        // Consulta sql para traer la información de los pedidos.
        const pedidos = await sql`SELECT p.id, 
                                         ciudades.nombre AS ciudad, 
                                         p.fecha_hora, 
                                         p.costo 
                                  FROM   pedidos p 
                                  JOIN   ciudades 
                                  ON     p.ciudad_id = ciudades.id `;

        res.status(200).json(pedidos); //Envío de respuesta de la petición.
    } catch {
        // Envío en caso de error
        res.status(500).json({
            message: "Error obteniendo pedidos"
        })
    }
});

app.post('/pedidos', async (req, res) => {
    try {
        const {ciudad, fechaHora, costo} = req.body;

        // Verificación de información
        if (!ciudad || !fechaHora || !costo) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos obligatorios'
            });
        }

        const ciudadId = await sql`SELECT id FROM ciudades WHERE nombre = ${ciudad}`;
        
        // Inserción en base de datos
        const nuevoPedido = await sql`INSERT INTO pedidos(ciudad_id, 
                                                          fecha_hora, 
                                                          costo)
                                      VALUES             (${ciudadId[0].id},
                                                          ${fechaHora},
                                                          ${costo})`;

        res.status(201).json({
            message: "Se inserto correctamente"
        });
    } 
    catch {
        //Envío en caso de error
        res.status(500).json({
            message: "Ocurrio un fallo al insertar en base de datos"
        });
    }
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`🚀 API simple corriendo en http://localhost:${port}`);
  testConnection();
});
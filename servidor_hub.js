const net = require('net');

const PORT = 3000;
const HOST = '127.0.0.1';

// Creamos el servidor 
const server = net.createServer((socket) => {
    console.log('Cliente conectado desde:', socket.remoteAddress);

    // Definir función que reciba datos del cliente (Lecturas del sensor)
    socket.on('data', (data) => {
        try {
            // Convertimos los datos a texto y luego a objeto para leer la temperatura
            const sensorData = JSON.parse(data.toString());
            console.log(`Mensaje recibido del cliente [Sensor ${sensorData.id}]: ${sensorData.temperatura}°C`);

            // Si la temperatura es alta, mandamos alerta
            if (sensorData.temperatura > 35) {
                socket.write('ALERTA_RECIBIDA');
            } else {
                socket.write('Mensaje recibido: Todo Normal');
            }
        } catch (e) {
            console.log('Error al procesar datos');
        }
    });

    // Definir mensaje de salida cuando el cliente se desconecta
    socket.on('end', () => {
        console.log('Client disconnected');
    });
});

// Manejo de error en el servidor
server.on('error', (err) => {
    console.log(`error en el servidor: ${err}`);
});

// Ponemos al servidor a escuchar
server.listen(PORT, HOST, () => {
    console.log(`Server listening on ${HOST}:${PORT}`);
});

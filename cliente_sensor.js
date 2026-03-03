const net = require('net');

const PORT = 3000;
const HOST = '127.0.0.1';

// Generamos un ID para el sensor
const ID_SENSOR = Math.floor(Math.random() * 100);

// Creamos la conexión 
const client = net.createConnection(PORT, HOST, () => {
    console.log('conectando al servidor...');

    // Usamos un intervalo para que sea un sensor real
    setInterval(() => {
        const temp = (Math.random() * 20 + 20).toFixed(1);
        const datos = JSON.stringify({ id: ID_SENSOR, temperatura: parseFloat(temp) });

        console.log('Enviando lectura al servidor...');
        client.write(datos);
    }, 3000);
});

// Cuando el servidor nos responde
client.on('data', (data) => {
    const respuesta = data.toString();
    console.log(`mensaje recibido del servidor: ${respuesta}`);

    if (respuesta === 'ALERTA_RECIBIDA') {
        console.log('!!! ACTIVANDO VENTILADORES DE EMERGENCIA !!!');
    }
});

// Manejo de errores
client.on('error', (err) => {
    console.error(`error del cliente: ${err}`);
});

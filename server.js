const WebSocket = require('ws');
const express = require('express');
const http = require('http');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// WebSocket Server
const wss = new WebSocket.Server({
    server,
    path: '/'
});

// Menyimpan client yang terhubung
const clients = new Set();

// Event yang digunakan BOOGOR
const allowedEvents = [
    'booking.created',
    'booking.updated',
    'booking.cancelled',
    'booking.status_updated',
    'payment.created',
    'payment.verified',
    'payment.rejected',
    'maintenance.updated'
];

// Ketika client terhubung
wss.on('connection', (ws) => {
    clients.add(ws);

    console.log('Client connected. Total:', clients.size);

    ws.send(JSON.stringify({
        event: 'connection.success',
        message: 'Terhubung ke BOOGOR WebSocket Server'
    }));

    ws.on('message', (message) => {
        console.log('Pesan dari client:', message.toString());
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log('Client disconnected. Total:', clients.size);
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

// Endpoint untuk mengecek server
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'BOOGOR WebSocket Server is running',
        connectedClients: clients.size
    });
});

// Endpoint untuk menerima notifikasi dari PHP
app.post('/notify', (req, res) => {
    const { event, data } = req.body;

    if (!event || !allowedEvents.includes(event)) {
        console.log('Event ditolak:', event);

        return res.status(400).json({
            success: false,
            message: 'Event tidak valid',
            event
        });
    }

    const message = JSON.stringify({
        event,
        data,
        timestamp: new Date().toISOString()
    });

    let sentCount = 0;

    clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
            sentCount++;
        }
    });

    console.log('================================');
    console.log('Event:', event);
    console.log('Data:', data);
    console.log('Dikirim ke:', sentCount, 'client');
    console.log('================================');

    res.json({
        success: true,
        event,
        sentTo: sentCount
    });
});

// Menjalankan server
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`BOOGOR WebSocket Server berjalan di port ${PORT}`);
    console.log(`HTTP: http://localhost:${PORT}`);
    console.log(`WebSocket: ws://localhost:${PORT}`);
});

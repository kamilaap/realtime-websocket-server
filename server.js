const WebSocket = require('ws');
const express = require('express');
const http = require('http');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json({ limit: '256kb' }));

// WebSocket Server
const wss = new WebSocket.Server({
    server,
    path: '/'
});

// Menyimpan client yang terhubung
const clients = new Set();

// Event yang benar-benar dikirim oleh Application Tier (PHP).
const allowedEvents = new Set([
    'booking.created',
    'booking.updated',
    'booking.cancelled',
    'booking.deleted',

    'payment.created',
    'payment.updated',
    'payment.verified',
    'payment.rejected',
    'payment.deleted',

    'pelanggan.created',
    'pelanggan.updated',
    'pelanggan.deleted',

    'maintenance.created',
    'maintenance.updated',
    'maintenance.status_updated',
    'maintenance.deleted',

    // Legacy event dari service pengelolaan metode pembayaran.
    'metode.updated'
]);

const notifySecret = process.env.WS_SECRET || '';
if (!notifySecret) {
    console.warn('[BOOGOR][WS] WS_SECRET belum diatur; endpoint /notify berjalan tanpa autentikasi (mode lokal).');
}

function isAuthorizedNotify(req) {
    if (!notifySecret) return true; // mode pengembangan lokal saja
    const supplied = req.get('X-WS-Secret') || '';
    const expectedBuffer = Buffer.from(notifySecret);
    const suppliedBuffer = Buffer.from(supplied);
    return suppliedBuffer.length === expectedBuffer.length
        && require('crypto').timingSafeEqual(suppliedBuffer, expectedBuffer);
}

// Ketika client terhubung
wss.on('connection', (ws) => {
    clients.add(ws);

    console.log('Client connected. Total:', clients.size);

    ws.send(JSON.stringify({
        event: 'connection.success',
        message: 'Terhubung ke BOOGOR WebSocket Server'
    }));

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
        message: 'BOOGOR WebSocket Server is running'
    });
});

// Endpoint untuk menerima notifikasi dari PHP
app.post('/notify', (req, res) => {
    if (!isAuthorizedNotify(req)) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized notification source'
        });
    }

    const { event, data } = req.body || {};

    if (typeof event !== 'string' || !allowedEvents.has(event)) {
        return res.status(400).json({
            success: false,
            message: 'Event tidak valid'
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
            try {
                client.send(message);
                sentCount++;
            } catch (error) {
                console.error('[BOOGOR][WS] Gagal mengirim ke client:', error.message);
            }
        }
    });

    console.log(`Event ${event} dikirim ke ${sentCount} client`);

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

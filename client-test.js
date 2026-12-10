const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:3000/');

ws.on('open', () => {
    console.log('Client berhasil terhubung!');
});

ws.on('message', (message) => {
    const response = JSON.parse(message.toString());

    console.log('Notifikasi diterima:');
    console.log(response);
});

ws.on('close', () => {
    console.log('Koneksi terputus.');
});

ws.on('error', (error) => {
    console.error('WebSocket error:', error.message);
});
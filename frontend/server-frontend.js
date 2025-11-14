/**
 * Servidor HTTP simple para servir el frontend
 * Ejecutar con: node server-frontend.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    // Ruta del archivo solicitado
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    
    // Extensión del archivo
    const extname = path.extname(filePath);
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    // Leer y servir el archivo
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo no encontrado</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end('Error del servidor: ' + error.code, 'utf-8');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log('╔════════════════════════════════════════════════╗');
    console.log('║                                                ║');
    console.log('║   🎨 FRONTEND - Biblioteca Digital ABB        ║');
    console.log('║                                                ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log('');
    console.log(`✅ Servidor frontend ejecutándose en:`);
    console.log(`   http://localhost:${PORT}`);
    console.log('');
    console.log('📡 Asegúrate de que el backend esté ejecutándose en:');
    console.log('   http://localhost:3000');
    console.log('');
    console.log('🎯 Abre tu navegador en http://localhost:8080');
    console.log('');
});

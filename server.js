const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    const requestedPath = req.url === '/' ? 'index.html' : req.url;
    const filePath = path.join(__dirname, requestedPath);
    const resolvedPath = path.resolve(filePath);
    
    if (!resolvedPath.startsWith(__dirname)) {
        res.writeHead(403);
        res.end('Forbidden: Directory traversal detected');
        return;
    }
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not Found');
        } else {
            const extname = path.extname(filePath);
            let contentType = 'text/html';
            if (extname === '.js') contentType = 'text/javascript';
            if (extname === '.css') contentType = 'text/css';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
});

server.listen(8000, () => {
    console.log('Server running on http://localhost:8000');
});
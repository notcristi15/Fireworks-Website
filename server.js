const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Tell Express to serve static files from the current directory
app.use(express.static(__dirname));

// Route to serve your fireworks page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`
🎆 Fireworks Server is live!
🚀 Access it at: http://localhost:${PORT}
Press Ctrl+C to stop the server.
    `);
});

require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectToServer } = require('./configurations');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectToServer();

        const server = http.createServer(app);

        server.listen(PORT, () => {
            console.log(` Server is listening on port ${PORT}`);
        });

        process.on('SIGINT', async() => {
            console.log(' Server shutting down...');
            process.exit(0);
        });

    } catch (err) {
        console.error(' Failed to start server:', err.message);
        process.exit(1);
    }
}

startServer();
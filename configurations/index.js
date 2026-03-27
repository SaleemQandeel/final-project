const { MongoClient } = require('mongodb');

let dbConnection;

module.exports = {
    connectToServer: async() => {
        try {
            const client = await MongoClient.connect(process.env.MONGODB_URI);
            dbConnection = client.db();
            console.log('Successfully connected to MongoDB.');
        } catch (err) {
            console.error('Failed to connect to MongoDB', err);
            throw err;
        }
    },
    getDb: () => dbConnection,
};
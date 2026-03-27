const newsRoutes = require('./news');

module.exports = (app) => {
    app.get('/', (req, res) => {
        res.status(200).json({
            status: true,
            message: 'Welcome to Gaza Aid News API!',
        });
    });
    app.use('/api/news', newsRoutes);
};
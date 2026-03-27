const { News } = require('../models');
const { scrapeNews } = require('../services/scraper');
const { newsValidator } = require('../validators');

exports.fetchAndStoreNews = async(req, res, next) => {
    try {
        const articles = await scrapeNews();
        const result = await News.saveMany(articles);

        res.status(201).json({
            ...result,
            totalPages: 10
        });
    } catch (err) {
        next(err);
    }
};

exports.getNews = async(req, res, next) => {
    try {
        const result = await News.find(req.query);

        res.status(200).json({
            ...result,
            totalPages: 10
        });
    } catch (err) {
        next(err);
    }
};


exports.addLike = async(req, res, next) => {
    try {
        const validation = newsValidator.validate(req.params);
        if (validation.error) {
            return res.status(400).json({
                status: false,
                message: validation.error.details[0].message
            });
        }

        const result = await News.addLike(req.params.id);

        if (result.status) {
            res.status(200).json({
                status: true,
                message: "Like added successfully."
            });
        } else {
            res.status(404).json({
                status: false,
                message: "News not found."
            });
        }
    } catch (err) {
        next(err);
    }
};
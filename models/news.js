const { getDb } = require('../configurations');
const { newsValidator } = require('../validators');
const { ObjectId } = require('mongodb');

class News {


    static async saveMany(articles) {
        const db = getDb();

        if (!articles || articles.length === 0) {
            return { status: true, message: "No new articles to save." };
        }

        const operations = articles.map(article => ({
            updateOne: {
                filter: { sourceUrl: article.sourceUrl },
                update: { $set: article },
                upsert: true
            }
        }));

        await db.collection('news').bulkWrite(operations);

        return {
            status: true,
            message: "News synchronized successfully."
        };
    }


    static async addLike(id) {
        const db = getDb();

        const result = await db.collection('news').updateOne({ _id: new ObjectId(id) }, { $inc: { likes: 1 } });

        return { status: result.modifiedCount > 0 };
    }


    static async find(options) {
        const db = getDb();
        const {
            title,
            date,
            sortBy = 'date',
            order = 'desc',
            page = 1,
            limit = 6
        } = options;

        const sortOrder = order === 'asc' ? 1 : -1;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        let filterQuery = {};
        if (title) {
            filterQuery.title = { $regex: title, $options: 'i' };
        }
        if (date) {
            filterQuery.date = date;
        }

        const collection = db.collection('news');
        const totalArticles = await collection.countDocuments(filterQuery);
        const totalPages = Math.ceil(totalArticles / parseInt(limit));

        const newsList = await collection
            .find(filterQuery)
            .sort({
                [sortBy]: sortOrder
            })
            .skip(skip)
            .limit(parseInt(limit))
            .toArray();

        return {
            newsList,
            totalArticles,
            currentPage: parseInt(page),
            totalPages: totalPages || 1
        };
    }

    static validateId(data) {
        return newsValidator.validate(data);
    }

}

module.exports = News;
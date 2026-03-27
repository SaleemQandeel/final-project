const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeNews() {
    const allArticles = new Map();

    let nextUrl =
        'https://www.motqdmon.com/search/label/%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A7%D8%AA';

    const maxPages = 10;
    let currentPage = 1;

    try {
        while (nextUrl && currentPage <= maxPages) {
            console.log(`➡️ Scraping page ${currentPage}: ${nextUrl}`);

            const response = await axios.get(nextUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0'
                },
                timeout: 20000,
                validateStatus: status => status >= 200 && status < 500
            });

            if (response.status !== 200) {
                console.warn(` Skipping page due to status ${response.status}`);
                break;
            }

            const $ = cheerio.load(response.data);

            $('.post-outer').each((_, el) => {
                const titleEl = $(el).find('h2.post-title a');
                const title = titleEl.text().trim();
                const sourceUrl = titleEl.attr('href');
                const date = $(el).find('a.timestamp-link').text().trim();

                if (title && sourceUrl && !allArticles.has(sourceUrl)) {
                    allArticles.set(sourceUrl, {
                        title,
                        sourceUrl,
                        date,
                        likes: 0
                    });
                }
            });

            const newNextUrl = $('a.blog-pager-older-link').attr('href');

            if (!newNextUrl || newNextUrl === nextUrl) {
                break;
            }

            nextUrl = newNextUrl;
            currentPage++;
        }
    } catch (error) {
        console.error('Scraping error:', error.message);
    }

    const articlesArray = Array.from(allArticles.values());
    console.log(`Finished scraping. Total articles: ${articlesArray.length}`);

    return articlesArray;
}

module.exports = { scrapeNews };
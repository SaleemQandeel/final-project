const router = require('express').Router();
const { newsController } = require('../controllers');

router.post('/fetch', newsController.fetchAndStoreNews);
router.get('/', newsController.getNews);
router.post('/:id/like', newsController.addLike);

module.exports = router;
const { Router } = require('express');
const ratingCtrl = require('../controllers/ratingCtrl');
const router = Router();

router.get('/:id', ratingCtrl.getRating);
router.post('/', ratingCtrl.setRating)

module.exports = router;
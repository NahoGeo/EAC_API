const { Router } = require('express');
const { uploadCarousel } = require('../sevices/media');
const carouselCtrl = require('../controllers/carouselCtrl');
const router = Router();

router.get('/:page', carouselCtrl.getCarousels);
router.get('/:id', carouselCtrl.getCarousel);
router.put('/set-main-img/:userId', carouselCtrl.selectMainImg);
router.post('/', uploadCarousel.single('file'), carouselCtrl.createCarousel);
router.put('/:id', carouselCtrl.editCarousel);
router.put('/img/:id', uploadCarousel.single('file'), carouselCtrl.editCarouselImg);
router.delete('/:id', carouselCtrl.deleteCarousel);

module.exports = router;
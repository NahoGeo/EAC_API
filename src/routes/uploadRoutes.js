const { Router } = require('express');
const { uploadCarousel } = require('../sevices/media');
const router = Router();

router.get('/', carouselCtrl.getCarousels);
router.get('/:id', carouselCtrl.getCarousel);
router.post('/', uploadCarousel.single('file'), carouselCtrl.createCarousel);
router.put('/:id', uploadCarousel.single('file'), carouselCtrl.editCarousel);
router.delete('/:id', carouselCtrl.deleteCarousel);

module.exports = router;
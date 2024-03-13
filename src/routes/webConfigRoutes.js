const { Router } = require('express');
const webConfigCtrl = require('../controllers/webConfigCtrl');
const router = Router();

router.get('/web-configs', webConfigCtrl.getWebConfigs);
router.put('/set-top-prod-status/:userId', webConfigCtrl.setTopProdStatus);
router.put('/set-carousel-status/:userId', webConfigCtrl.setCarouselStatus);

module.exports = router;
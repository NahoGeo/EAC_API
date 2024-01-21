const { Router } = require('express');
const webConfigCtrl = require('../controllers/webConfigCtrl');
const router = Router();

router.get('/top-prod-status', webConfigCtrl.getTopProdStatus);
router.put('/set-top-prod-status', webConfigCtrl.setTopProdStatus);

module.exports = router;
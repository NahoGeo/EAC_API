const {Router}= require('express');
const quotationsCtrl = require('../controllers/quotationsCtrl');
const router= Router()

router.post('/', quotationsCtrl.sendEmail)

module.exports = router
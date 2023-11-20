const { Router } = require('express');
const productsCtrl = require('../controllers/productsCtrl');
const { uploadProducts } = require('../sevices/media');

const router = Router();

router.get('/', productsCtrl.getProducs);
router.get('/:id', productsCtrl.getProduct);
router.post('/', uploadProducts.single('file'), productsCtrl.createProduct);
router.put('/:id', productsCtrl.editProduct);
router.delete('/:id', productsCtrl.deleteProduct);

module.exports = router;
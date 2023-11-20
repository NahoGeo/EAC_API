const { Router } = require('express');
const customersCtrl = require('../controllers/customersCtrl');
const router = Router();

router.get('/', customersCtrl.getCustomers);
router.get('/:id', customersCtrl.getCustomer);
router.put('/:id', customersCtrl.editCustomer);
router.delete('/:id', customersCtrl.deleteCustomer);

module.exports = router;
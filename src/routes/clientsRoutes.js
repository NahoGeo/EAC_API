const { Router } = require('express');
const clientsCtrl = require('../controllers/clientsCtrl');
const router = Router();

router.get('/', clientsCtrl.getClients);
router.get('/:id', clientsCtrl.getClient);
router.put('/:id', clientsCtrl.editClient);
router.delete('/:id', clientsCtrl.deleteClient);

module.exports = router;
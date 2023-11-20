const { Router } = require('express');
const usersCtrl = require('../controllers/usersCtrl');
const router = Router();

router.get('/', usersCtrl.getUsers);
router.get('/:id', usersCtrl.getUser);
router.put('/:id', usersCtrl.editUser);
router.delete('/:id', usersCtrl.deleteUser);


module.exports = router;